import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project, ProjectStatus, ProjectType } from './entities/project.entity';
import { CreateProjectDto } from './dto/create-project.dto';
import { User, UserRole } from '../users/entities/user.entity';
import { UsageService } from '../usage/usage.service';

export interface ProjectFilters {
  page?: number;
  limit?: number;
  status?: ProjectStatus;
  type?: ProjectType;
  search?: string;
}

@Injectable()
export class ProjectsService {
  private readonly logger = new Logger(ProjectsService.name);

  constructor(
    @InjectRepository(Project)
    private readonly projectsRepository: Repository<Project>,
    private readonly usageService: UsageService,
  ) {}

  async create(createProjectDto: CreateProjectDto, userId: string): Promise<Project> {
    const project = this.projectsRepository.create({
      ...createProjectDto,
      ownerId: userId,
      deadline: createProjectDto.deadline ? new Date(createProjectDto.deadline) : null,
      status: ProjectStatus.DRAFT,
    });

    return this.projectsRepository.save(project);
  }

  async findAll(
    filters: ProjectFilters = {},
    userId?: string,
    userRole?: UserRole,
  ) {
    const { page = 1, limit = 20, status, type, search } = filters;
    const skip = (page - 1) * limit;

    const qb = this.projectsRepository
      .createQueryBuilder('project')
      .leftJoinAndSelect('project.owner', 'owner')
      .orderBy('project.createdAt', 'DESC')
      .skip(skip)
      .take(limit);

    // Non-admins can only see their own projects
    if (userRole !== UserRole.ADMIN) {
      qb.where('project.ownerId = :userId', { userId });
    }

    if (status) qb.andWhere('project.status = :status', { status });
    if (type) qb.andWhere('project.type = :type', { type });
    if (search) {
      qb.andWhere('(project.name ILIKE :search OR project.description ILIKE :search)', {
        search: `%${search}%`,
      });
    }

    const [data, total] = await qb.getManyAndCount();

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: string, userId?: string, userRole?: UserRole): Promise<Project> {
    const project = await this.projectsRepository.findOne({
      where: { id },
      relations: ['owner', 'translations'],
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    if (userRole !== UserRole.ADMIN && project.ownerId !== userId) {
      throw new ForbiddenException('You do not have access to this project');
    }

    return project;
  }

  async update(
    id: string,
    updateData: Partial<CreateProjectDto>,
    userId: string,
    userRole: UserRole,
  ): Promise<Project> {
    const project = await this.findOne(id, userId, userRole);

    if (project.status === ProjectStatus.COMPLETED || project.status === ProjectStatus.CANCELLED) {
      throw new BadRequestException(`Cannot update a ${project.status} project`);
    }

    Object.assign(project, updateData);
    return this.projectsRepository.save(project);
  }

  async updateStatus(id: string, status: ProjectStatus, userId: string, userRole: UserRole): Promise<Project> {
    const project = await this.findOne(id, userId, userRole);
    project.status = status;

    if (status === ProjectStatus.COMPLETED) {
      project.completedAt = new Date();
    }

    return this.projectsRepository.save(project);
  }

  async remove(id: string, userId: string, userRole: UserRole): Promise<void> {
    const project = await this.findOne(id, userId, userRole);

    if (project.status === ProjectStatus.IN_PROGRESS) {
      throw new BadRequestException('Cannot delete a project that is in progress');
    }

    await this.projectsRepository.update(id, { status: ProjectStatus.ARCHIVED });
  }

  async getStats(userId?: string, userRole?: UserRole): Promise<Record<string, any>> {
    const qb = this.projectsRepository.createQueryBuilder('project');

    if (userRole !== UserRole.ADMIN && userId) {
      qb.where('project.ownerId = :userId', { userId });
    }

    const [total, active, completed, inProgress] = await Promise.all([
      qb.getCount(),
      this.projectsRepository.count({ where: { ownerId: userId, status: ProjectStatus.ACTIVE } }),
      this.projectsRepository.count({ where: { ownerId: userId, status: ProjectStatus.COMPLETED } }),
      this.projectsRepository.count({ where: { ownerId: userId, status: ProjectStatus.IN_PROGRESS } }),
    ]);

    return { total, active, completed, inProgress };
  }
}

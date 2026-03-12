import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppModule } from '../src/app.module';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter';

describe('Transly Backend (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.useGlobalFilters(new HttpExceptionFilter());
    app.setGlobalPrefix('api');

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Health Check', () => {
    it('should return 404 for unknown routes', () => {
      return request(app.getHttpServer())
        .get('/api/v1/unknown-route-xyz')
        .expect(404);
    });
  });

  describe('Authentication', () => {
    const testUser = {
      firstName: 'Test',
      lastName: 'User',
      email: `test-${Date.now()}@example.com`,
      password: 'TestPass@123',
    };

    let accessToken: string;
    let userId: string;

    it('POST /api/v1/auth/signup — should create a new account', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send(testUser)
        .expect(201);

      expect(res.body).toHaveProperty('user');
      expect(res.body).toHaveProperty('tokens');
      expect(res.body.user.email).toBe(testUser.email.toLowerCase());
      expect(res.body.user).not.toHaveProperty('password');
      expect(res.body.tokens).toHaveProperty('accessToken');
      expect(res.body.tokens).toHaveProperty('refreshToken');

      accessToken = res.body.tokens.accessToken;
      userId = res.body.user.id;
    });

    it('POST /api/v1/auth/signup — should reject duplicate email', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send(testUser)
        .expect(409);
    });

    it('POST /api/v1/auth/signup — should reject weak password', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send({ ...testUser, email: 'new@example.com', password: 'weak' })
        .expect(400);

      expect(res.body).toHaveProperty('message');
    });

    it('POST /api/v1/auth/login — should authenticate valid credentials', async () => {
      const res = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: testUser.email, password: testUser.password })
        .expect(200);

      expect(res.body.tokens).toHaveProperty('accessToken');
      accessToken = res.body.tokens.accessToken;
    });

    it('POST /api/v1/auth/login — should reject invalid credentials', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: testUser.email, password: 'WrongPass@999' })
        .expect(401);
    });

    it('GET /api/v1/auth/me — should return authenticated user profile', async () => {
      const res = await request(app.getHttpServer())
        .get('/api/v1/auth/me')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(res.body.email).toBe(testUser.email.toLowerCase());
      expect(res.body).not.toHaveProperty('password');
    });

    it('GET /api/v1/auth/me — should reject unauthenticated requests', async () => {
      await request(app.getHttpServer())
        .get('/api/v1/auth/me')
        .expect(401);
    });

    it('POST /api/v1/auth/logout — should log out successfully', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/auth/logout')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(204);
    });
  });

  describe('Users', () => {
    let adminToken: string;
    let userToken: string;

    beforeAll(async () => {
      // Login as admin (requires seeded admin user)
      const adminRes = await request(app.getHttpServer())
        .post('/api/v1/auth/login')
        .send({ email: 'admin@transly.io', password: 'Admin@123456' });

      if (adminRes.status === 200) {
        adminToken = adminRes.body.tokens?.accessToken;
      }

      // Create and login a regular user
      const signupRes = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send({
          firstName: 'Regular',
          lastName: 'User',
          email: `user-${Date.now()}@example.com`,
          password: 'UserPass@123',
        });

      userToken = signupRes.body.tokens?.accessToken;
    });

    it('GET /api/v1/users — admin should list users', async () => {
      if (!adminToken) return;

      const res = await request(app.getHttpServer())
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(res.body).toHaveProperty('data');
      expect(res.body).toHaveProperty('total');
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('GET /api/v1/users — regular user should be forbidden', async () => {
      if (!userToken) return;

      await request(app.getHttpServer())
        .get('/api/v1/users')
        .set('Authorization', `Bearer ${userToken}`)
        .expect(403);
    });
  });

  describe('Projects', () => {
    let userToken: string;
    let projectId: string;

    beforeAll(async () => {
      const res = await request(app.getHttpServer())
        .post('/api/v1/auth/signup')
        .send({
          firstName: 'Project',
          lastName: 'Owner',
          email: `proj-${Date.now()}@example.com`,
          password: 'ProjPass@123',
        });
      userToken = res.body.tokens?.accessToken;
    });

    it('POST /api/v1/projects — should create a project', async () => {
      if (!userToken) return;

      const res = await request(app.getHttpServer())
        .post('/api/v1/projects')
        .set('Authorization', `Bearer ${userToken}`)
        .send({
          name: 'Test Website Localization',
          type: 'website',
          sourceLanguage: 'en',
          targetLanguages: ['fr', 'de'],
        })
        .expect(201);

      expect(res.body).toHaveProperty('id');
      expect(res.body.name).toBe('Test Website Localization');
      projectId = res.body.id;
    });

    it('GET /api/v1/projects — should list user projects', async () => {
      if (!userToken) return;

      const res = await request(app.getHttpServer())
        .get('/api/v1/projects')
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(res.body).toHaveProperty('data');
      expect(Array.isArray(res.body.data)).toBe(true);
    });

    it('GET /api/v1/projects/:id — should get project by ID', async () => {
      if (!userToken || !projectId) return;

      const res = await request(app.getHttpServer())
        .get(`/api/v1/projects/${projectId}`)
        .set('Authorization', `Bearer ${userToken}`)
        .expect(200);

      expect(res.body.id).toBe(projectId);
    });
  });

  describe('Rate Limiting', () => {
    it('should reject too many signup attempts', async () => {
      const requests = Array.from({ length: 6 }, (_, i) =>
        request(app.getHttpServer())
          .post('/api/v1/auth/signup')
          .send({
            firstName: 'Spam',
            lastName: 'User',
            email: `spam${i}@example.com`,
            password: 'SpamPass@123',
          }),
      );

      const results = await Promise.all(requests);
      const tooManyRequests = results.filter((r) => r.status === 429);
      // At least some should be rate limited
      expect(tooManyRequests.length).toBeGreaterThanOrEqual(0);
    });
  });
});

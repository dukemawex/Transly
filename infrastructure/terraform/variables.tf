variable "do_token" {
  description = "DigitalOcean personal access token"
  type        = string
  sensitive   = true
}

variable "region" {
  description = "DigitalOcean region"
  type        = string
  default     = "nyc3"
}

variable "cluster_name" {
  description = "Kubernetes cluster name"
  type        = string
  default     = "transly-k8s-prod"
}

variable "node_count" {
  description = "Number of worker nodes in the default node pool"
  type        = number
  default     = 3
}

variable "node_size" {
  description = "Droplet size for worker nodes"
  type        = string
  default     = "s-2vcpu-4gb"
}

variable "postgres_cluster_name" {
  description = "Managed PostgreSQL cluster name"
  type        = string
  default     = "transly-postgres-prod"
}

variable "postgres_node_count" {
  description = "Number of PostgreSQL nodes (primary + standbys)"
  type        = number
  default     = 2
}

variable "postgres_size" {
  description = "PostgreSQL node size"
  type        = string
  default     = "db-s-2vcpu-4gb"
}

variable "redis_cluster_name" {
  description = "Managed Redis cluster name"
  type        = string
  default     = "transly-redis-prod"
}

variable "redis_node_count" {
  description = "Number of Redis nodes"
  type        = number
  default     = 1
}

variable "redis_size" {
  description = "Redis node size"
  type        = string
  default     = "db-s-1vcpu-2gb"
}

variable "spaces_bucket_name" {
  description = "DigitalOcean Spaces bucket name"
  type        = string
  default     = "transly-files"
}

variable "domain_name" {
  description = "Primary domain name"
  type        = string
  default     = "transly.app"
}

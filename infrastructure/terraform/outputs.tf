output "cluster_id" {
  description = "Kubernetes cluster ID"
  value       = digitalocean_kubernetes_cluster.transly.id
}

output "cluster_endpoint" {
  description = "Kubernetes API server endpoint"
  value       = digitalocean_kubernetes_cluster.transly.endpoint
  sensitive   = true
}

output "postgres_host" {
  description = "PostgreSQL cluster private host"
  value       = digitalocean_database_cluster.postgres.private_host
  sensitive   = true
}

output "postgres_port" {
  description = "PostgreSQL port"
  value       = digitalocean_database_cluster.postgres.port
}

output "postgres_database" {
  description = "PostgreSQL database name"
  value       = digitalocean_database_db.transly.name
}

output "postgres_user" {
  description = "PostgreSQL application user"
  value       = digitalocean_database_user.transly.name
}

output "postgres_password" {
  description = "PostgreSQL application user password"
  value       = digitalocean_database_user.transly.password
  sensitive   = true
}

output "redis_host" {
  description = "Redis cluster private host"
  value       = digitalocean_database_cluster.redis.private_host
  sensitive   = true
}

output "redis_port" {
  description = "Redis port"
  value       = digitalocean_database_cluster.redis.port
}

output "redis_password" {
  description = "Redis auth password"
  value       = digitalocean_database_cluster.redis.password
  sensitive   = true
}

output "spaces_bucket_domain" {
  description = "Spaces bucket domain name"
  value       = "${var.spaces_bucket_name}.${var.region}.digitaloceanspaces.com"
}

output "load_balancer_ip" {
  description = "Load balancer public IP"
  value       = digitalocean_loadbalancer.transly.ip
}

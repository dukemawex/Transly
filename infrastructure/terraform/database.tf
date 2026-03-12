resource "digitalocean_database_cluster" "postgres" {
  name       = var.postgres_cluster_name
  engine     = "pg"
  version    = "16"
  size       = var.postgres_size
  region     = var.region
  node_count = var.postgres_node_count

  maintenance_window {
    hour = "04:00:00"
    day  = "sunday"
  }
}

resource "digitalocean_database_db" "transly" {
  cluster_id = digitalocean_database_cluster.postgres.id
  name       = "transly"
}

resource "digitalocean_database_user" "transly" {
  cluster_id = digitalocean_database_cluster.postgres.id
  name       = "transly_app"
}

resource "digitalocean_database_firewall" "postgres" {
  cluster_id = digitalocean_database_cluster.postgres.id
  rule {
    type  = "k8s"
    value = digitalocean_kubernetes_cluster.transly.id
  }
}

resource "digitalocean_database_cluster" "redis" {
  name       = var.redis_cluster_name
  engine     = "redis"
  version    = "7"
  size       = var.redis_size
  region     = var.region
  node_count = var.redis_node_count
}

resource "digitalocean_database_firewall" "redis" {
  cluster_id = digitalocean_database_cluster.redis.id
  rule {
    type  = "k8s"
    value = digitalocean_kubernetes_cluster.transly.id
  }
}

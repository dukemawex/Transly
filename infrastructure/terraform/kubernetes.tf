resource "digitalocean_kubernetes_cluster" "transly" {
  name    = var.cluster_name
  region  = var.region
  version = "1.29.1-do.0"

  node_pool {
    name       = "worker-pool"
    size       = var.node_size
    node_count = var.node_count
    auto_scale = true
    min_nodes  = 2
    max_nodes  = 6
    labels = {
      environment = "production"
      app         = "transly"
    }
  }

  maintenance_policy {
    start_time = "04:00"
    day        = "sunday"
  }
}

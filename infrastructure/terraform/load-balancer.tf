resource "digitalocean_loadbalancer" "transly" {
  name   = "transly-lb-prod"
  region = var.region

  forwarding_rule {
    entry_port      = 80
    entry_protocol  = "http"
    target_port     = 80
    target_protocol = "http"
  }

  forwarding_rule {
    entry_port       = 443
    entry_protocol   = "https"
    target_port      = 80
    target_protocol  = "http"
    certificate_name = digitalocean_certificate.transly.name
  }

  healthcheck {
    port     = 80
    protocol = "http"
    path     = "/health"
  }

  droplet_tag = "transly-k8s"
}

resource "digitalocean_certificate" "transly" {
  name    = "transly-cert"
  type    = "lets_encrypt"
  domains = [var.domain_name, "www.${var.domain_name}", "api.${var.domain_name}"]
}

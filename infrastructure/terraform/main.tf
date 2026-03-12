resource "digitalocean_domain" "transly" {
  name = var.domain_name
}

resource "digitalocean_record" "root" {
  domain = digitalocean_domain.transly.name
  type   = "A"
  name   = "@"
  value  = digitalocean_loadbalancer.transly.ip
  ttl    = 300
}

resource "digitalocean_record" "www" {
  domain = digitalocean_domain.transly.name
  type   = "CNAME"
  name   = "www"
  value  = "@"
  ttl    = 300
}

resource "digitalocean_record" "api" {
  domain = digitalocean_domain.transly.name
  type   = "A"
  name   = "api"
  value  = digitalocean_loadbalancer.transly.ip
  ttl    = 300
}

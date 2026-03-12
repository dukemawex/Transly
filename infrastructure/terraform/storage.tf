resource "digitalocean_spaces_bucket" "files" {
  name   = var.spaces_bucket_name
  region = var.region
  acl    = "private"

  cors_rule {
    allowed_headers = ["*"]
    allowed_methods = ["GET", "PUT", "POST", "DELETE"]
    allowed_origins = ["https://transly.app", "https://www.transly.app"]
    max_age_seconds = 3000
  }

  lifecycle_rule {
    id      = "expire-tmp"
    enabled = true
    prefix  = "tmp/"
    expiration {
      days = 1
    }
  }
}

resource "digitalocean_cdn" "files" {
  origin         = digitalocean_spaces_bucket.files.bucket_domain_name
  ttl            = 3600
  custom_domain  = "cdn.${var.domain_name}"
}

# Deployment Guide

## Prerequisites

- [doctl](https://docs.digitalocean.com/reference/doctl/) authenticated
- [kubectl](https://kubernetes.io/docs/tasks/tools/) ≥ 1.28
- [helm](https://helm.sh/) ≥ 3.14
- [terraform](https://www.terraform.io/) ≥ 1.6

---

## 1. Provision Infrastructure (Terraform)

```bash
cd infrastructure/terraform
cp terraform.tfvars.example terraform.tfvars
# Edit terraform.tfvars with your DO token and desired settings

terraform init
terraform plan
terraform apply
```

Key outputs:
- `cluster_id` — K8s cluster ID
- `postgres_host` / `postgres_password` — DB credentials
- `redis_host` / `redis_password` — Redis credentials

---

## 2. Configure kubectl

```bash
doctl kubernetes cluster kubeconfig save transly-k8s-prod
kubectl get nodes  # verify connectivity
```

---

## 3. Install Cluster Add-ons

```bash
# NGINX Ingress Controller
kubectl apply -f https://raw.githubusercontent.com/kubernetes/ingress-nginx/controller-v1.9.5/deploy/static/provider/do/deploy.yaml

# cert-manager (TLS)
kubectl apply -f https://github.com/cert-manager/cert-manager/releases/download/v1.14.4/cert-manager.yaml

# Apply ClusterIssuer for Let's Encrypt
cat <<EOF | kubectl apply -f -
apiVersion: cert-manager.io/v1
kind: ClusterIssuer
metadata:
  name: letsencrypt-prod
spec:
  acme:
    server: https://acme-v02.api.letsencrypt.org/directory
    email: engineering@transly.app
    privateKeySecretRef:
      name: letsencrypt-prod
    solvers:
    - http01:
        ingress:
          class: nginx
EOF

# Sealed Secrets
kubectl apply -f https://github.com/bitnami-labs/sealed-secrets/releases/download/v0.26.2/controller.yaml
```

---

## 4. Create Kubernetes Secrets

```bash
# Create plain secret file (DO NOT COMMIT)
cat > /tmp/transly-secret.yaml <<EOF
apiVersion: v1
kind: Secret
metadata:
  name: transly-secrets
  namespace: transly
type: Opaque
stringData:
  DATABASE_URL: "postgresql://user:pass@host:5432/transly"
  REDIS_URL: "redis://:pass@host:6379"
  JWT_SECRET: "$(openssl rand -hex 64)"
  JWT_REFRESH_SECRET: "$(openssl rand -hex 64)"
  STRIPE_SECRET_KEY: "sk_live_..."
  STRIPE_WEBHOOK_SECRET: "whsec_..."
  SENDGRID_API_KEY: "SG...."
  DO_SPACES_KEY: "..."
  DO_SPACES_SECRET: "..."
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: "pk_live_..."
EOF

kubeseal --format yaml < /tmp/transly-secret.yaml > infrastructure/kubernetes/secrets.yaml
rm /tmp/transly-secret.yaml
kubectl apply -f infrastructure/kubernetes/secrets.yaml
```

---

## 5. Configure DO Container Registry

```bash
doctl registry login
doctl registry kubernetes-manifest | kubectl apply -f -
```

---

## 6. Apply Kubernetes Manifests

```bash
kubectl apply -f infrastructure/kubernetes/namespace.yaml
kubectl apply -f infrastructure/kubernetes/configmap.yaml
kubectl apply -f infrastructure/kubernetes/secrets.yaml
kubectl apply -f infrastructure/kubernetes/pvc.yaml
```

---

## 7. Deploy via Helm

```bash
helm upgrade --install transly ./infrastructure/helm \
  --namespace transly \
  --values ./infrastructure/helm/values.yaml \
  --values ./infrastructure/helm/values.production.yaml \
  --set backend.image.tag=$(git rev-parse --short HEAD) \
  --set frontend.image.tag=$(git rev-parse --short HEAD) \
  --wait --atomic
```

---

## 8. Verify Deployment

```bash
kubectl get pods -n transly
kubectl get ingress -n transly
kubectl logs -n transly deployment/transly-backend --tail=50
```

---

## GitHub Actions (Automated)

Set these repository secrets in GitHub → Settings → Secrets:

| Secret | Description |
|---|---|
| `DO_ACCESS_TOKEN` | DigitalOcean personal access token |

Deployments trigger automatically on push to `main`.

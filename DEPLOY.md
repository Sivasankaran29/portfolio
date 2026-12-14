# Deploying the portfolio

Aurora Light design, served by nginx.

> Status: the site itself was tested in a browser. The Docker, Kubernetes and Bitbucket files are
> standard configurations but were **not run** in this environment (the Docker daemon was not running),
> so do a first deploy to a test namespace before pointing your domain at it.

## 1. Run locally (no Docker)
```bash
node serve.cjs            # http://localhost:4173  -> portfolio
```

## 2. Docker
```bash
docker build -t portfolio .
docker run --rm -p 8080:8080 -e THEME=aurora portfolio     # http://localhost:8080
# or
docker compose up --build
```

## 3. Kubernetes (any cluster: EKS, AKS, k3s, on-prem)
```bash
# set your image and domain first: k8s/deployment.yaml (image, host)
kubectl apply -f k8s/
kubectl rollout status deploy/portfolio
```
No ingress controller? `kubectl port-forward svc/portfolio 8080:80`.

## 4. AWS
1. Create an ECR repository `portfolio`.
2. Push: `aws ecr get-login-password | docker login --username AWS --password-stdin <acct>.dkr.ecr.<region>.amazonaws.com`, then `docker tag` and `docker push`.
3. Run on **EKS** (`kubectl apply -f k8s/`), or the simpler **ECS Fargate / App Runner** pointing at the ECR image (port 8080, health check `/healthz`), or a plain **EC2** with `docker run`.

## 5. Azure
1. `az acr create -n <name> -g <rg> --sku Basic`, then `az acr build -t portfolio:1 -r <name> .`
2. Run on **AKS** (`az aks get-credentials` + `kubectl apply -f k8s/`) or **Azure Container Apps**
   (`az containerapp up --image <name>.azurecr.io/portfolio:1 --target-port 8080 --ingress external`).

## 6. On-premise
Any host with Docker works (`docker run -d -p 80:8080 --restart unless-stopped -e THEME=aurora <image>`).
For a cluster, use k3s or kubeadm, a private registry (Harbor, registry:2) and `k8s/`.
Air-gapped: `docker save portfolio > portfolio.tar`, copy it across, `docker load < portfolio.tar`.

## 7. Bitbucket Pipelines
`bitbucket-pipelines.yml` validates and builds on every push; `main` pushes to ECR and applies `k8s/` to EKS.
Run the custom pipelines `deploy-azure-aks` or `deploy-onprem` from the Bitbucket UI. Variables to define
are listed at the top of the file. Never commit credentials.

## Editing content
All text lives in `site/shared/content.js`. Change it once and all three designs update.
Replace `site/assets/Sivasankaran_K_AI_Engineer_Resume.pdf` with your latest resume.

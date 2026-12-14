# Portfolio: Sivasankaran K, AI Engineer

Static portfolio site (plain HTML, CSS and JavaScript, no build step) with a Docker, Kubernetes and Bitbucket
deployment setup.

- **Live site:** https://sivasankaran29.github.io/portfolio/
- **Design:** "Aurora Light", a light editorial theme with animated agent-crew graphic and expandable case studies.
- **Content:** all text lives in `site/shared/content.js`.

## Run locally
```bash
node serve.cjs        # http://localhost:4173
```

## Deploy
| Target | How |
|---|---|
| GitHub Pages (free) | Pages serves this repo from `main` / root |
| Docker | `docker build -t portfolio . && docker run -p 8080:8080 portfolio` |
| Kubernetes | `kubectl apply -f k8s/` (set image and domain first) |
| AWS / Azure / on-prem | see [DEPLOY.md](DEPLOY.md) and `bitbucket-pipelines.yml` |

The Docker, Kubernetes and Bitbucket files are standard configurations; do a first run in a test environment.

## Notes
The public resume PDF in `site/assets/` omits the phone number on purpose.

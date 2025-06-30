# Infrastructure - LinkedIn Outreach Agent

This directory contains all infrastructure-related configuration files for deploying and running the LinkedIn Outreach Agent.

## Structure

```
infrastructure/
├── docker/         # Docker configuration
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
└── kubernetes/     # Kubernetes manifests
    ├── backend/
    ├── frontend/
    ├── database/
    └── ingress/
```

## Docker

### Local Development

Run the entire stack locally:
```bash
docker-compose up -d
```

### Production Build

Build production images:
```bash
docker build -f docker/Dockerfile.backend -t linkedin-agent-backend .
docker build -f docker/Dockerfile.frontend -t linkedin-agent-frontend .
```

## Kubernetes

Deploy to Kubernetes cluster:
```bash
kubectl apply -f kubernetes/
```

## Environment Configuration

Each environment (dev, staging, production) has its own configuration:
- Development: Uses docker-compose with local volumes
- Staging: Kubernetes with staging namespace
- Production: Kubernetes with production namespace and autoscaling

## Security Considerations

- All secrets are managed through Kubernetes secrets
- Database connections use SSL
- API keys are never committed to the repository
- Network policies restrict inter-service communication 
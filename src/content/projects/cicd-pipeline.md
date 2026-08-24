---
title: 'Pipeline CI/CD Multi-Ambiente'
description: 'Sistema de integración y despliegue continuo con GitHub Actions, ArgoCD y ambientes efímeros para feature branches.'
tags: ['CI/CD', 'GitHub Actions', 'ArgoCD', 'GitOps', 'Docker']
featured: true
order: 2
---

## Arquitectura

Pipeline GitOps con GitHub Actions para CI y ArgoCD para CD. Cada feature branch genera un ambiente efímero en Kubernetes para testing end-to-end antes del merge.

## Highlights

- Builds paralelos con cache de capas Docker.
- Ambientes preview auto-generados por PR.
- Rollback automático en caso de health check failures.
- Secrets management con AWS Secrets Manager + External Secrets Operator.

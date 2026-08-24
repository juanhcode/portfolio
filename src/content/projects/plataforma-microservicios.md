---
title: 'Plataforma de Microservicios Cloud-Native'
description: 'Arquitectura distribuida en AWS con EKS, API Gateway, y event-driven communication usando Apache Kafka para procesamiento en tiempo real.'
tags: ['AWS', 'Kubernetes', 'Kafka', 'Microservicios', 'Terraform']
featured: true
order: 1
repoUrl: 'https://github.com/juanhoyos/microservices-platform'
---

## Arquitectura

Plataforma de microservicios desplegada en AWS EKS con comunicación asíncrona entre servicios usando Apache Kafka. Incluye API Gateway centralizado, service mesh con Istio, y observabilidad completa con Prometheus + Grafana.

## Decisiones Técnicas

- **EKS sobre ECS**: Necesidad de portabilidad multi-cloud y ecosistema Kubernetes.
- **Kafka sobre SQS**: Requerimiento de replay de eventos y múltiples consumidores.
- **Terraform**: Infrastructure as Code para reproducibilidad y versionado.

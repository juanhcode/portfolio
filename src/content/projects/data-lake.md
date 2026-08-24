---
title: 'Data Lake Serverless con Analytics en Tiempo Real'
description: 'Arquitectura data lake en AWS con ingesta streaming via Kinesis, almacenamiento en S3, y consultas con Athena y Redshift Serverless.'
tags: ['AWS', 'Data Lake', 'Kinesis', 'Athena', 'Serverless']
featured: false
order: 3
---

## Arquitectura

Data lake construido sobre S3 con capas Bronze/Silver/Gold. Ingesta en tiempo real mediante Kinesis Data Streams y transformaciones con AWS Glue.

## Componentes

- **Ingesta**: Kinesis Data Streams + Firehose
- **Almacenamiento**: S3 con particionado por fecha
- **Procesamiento**: AWS Glue ETL (PySpark)
- **Consultas**: Athena para ad-hoc, Redshift Serverless para dashboards

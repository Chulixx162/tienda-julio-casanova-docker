# Tienda Julio Casanova — Despliegue con Docker Compose

Aplicación web multicontenedor (Ruta B — Tienda SENA personalizada) compuesta por un frontend en React + Vite servido con Nginx, una API REST en Node.js + Express, una base de datos MySQL 8.4 con volumen persistente y Adminer como cliente web de administración.

## Requisitos

- Docker y Docker Compose (v2+)

## Cómo desplegar

1. Clonar el repositorio.
2. Copiar `.env.example` a `.env` y completar los valores de configuración:
   ```bash
   cp .env.example .env
   ```
3. Construir y levantar todos los servicios en segundo plano:
   ```bash
   docker compose up -d --build
   ```
4. Abrir en el navegador:
   - Aplicación web: http://localhost:8080
   - API (healthcheck): http://localhost:3000/api/health
   - Adminer (base de datos): http://localhost:8081

## Servicios y puertos

| Servicio | Imagen | Puerto | Descripción |
|---|---|---|---|
| `web` | `julioandresc/web-tienda:3.0` | `8080:80` | Frontend React + Vite servido con Nginx 1.27 Alpine |
| `api` | `julioandresc/api-tienda:3.0` | `3000:3000` | API REST en Node.js 20 Alpine + Express |
| `db` | `mysql:8.4` | Interno (`3306`) | Base de datos MySQL con volumen `datos` y `healthcheck` |
| `adminer` | `adminer` | `8081:8080` | Cliente web para administrar MySQL dentro de la red |

## Imágenes en Docker Hub

- https://hub.docker.com/r/julioandresc/api-tienda (etiqueta `3.0`)
- https://hub.docker.com/r/julioandresc/web-tienda (etiqueta `3.0`)

## Autor

Julio Andrés Casanova Ramírez · Ficha de origen 3407799 · Curso Docker Ficha 3663942

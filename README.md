# CodeAlpha Internship – Task 4
## Web Server Using Docker

### Project Overview
This project demonstrates how to deploy a static website inside a Docker container using the Nginx web server.

The website is packaged into a Docker image and deployed locally using Docker Desktop.

### Technologies Used
- Docker
- Docker Desktop
- Nginx
- HTML5
- CSS3
- JavaScript

### Project Structure
```text
CodeAlpha_Docker_Web_Server/
├── website/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── screenshots/
├── Dockerfile
├── .dockerignore
└── README.md
```

### Docker Implementation

**1. Build the Docker image**
```bash
docker build -t codealpha-webserver:v1 .
```

**2. Run the container**
```bash
docker run -d --name codealpha-webserver -p 8081:80 --restart unless-stopped codealpha-webserver:v1
```

**3. Access the website**

Open: http://localhost:8081

### Container Management

```bash
docker ps
docker stop codealpha-webserver
docker start codealpha-webserver
docker restart codealpha-webserver
docker logs codealpha-webserver
```

### Health Monitoring

The Dockerfile includes a HEALTHCHECK instruction to monitor whether Nginx is responding.

Check container health:
```bash
docker inspect --format='{{.State.Health.Status}}' codealpha-webserver
```

### Nginx Configuration Test
```bash
docker exec codealpha-webserver nginx -t
```

### Learning Outcomes
- Understood Docker images and containers.
- Built a custom Docker image.
- Deployed a website using Nginx.
- Learned Docker container lifecycle commands.
- Monitored container health and inspected logs.
- Understood port mapping between the host and container.

### Author
**Omshri Anil Singh**

CodeAlpha Internship – Task 4: Web Server Using Docker
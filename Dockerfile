
FROM nginx:alpine

# Copy all website files into Nginx
COPY website/ /usr/share/nginx/html/

# Expose HTTP port
EXPOSE 80

# Monitor web server health
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 CMD wget -q --spider http://127.0.0.1/ || exit 1

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]

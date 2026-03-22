FROM mysql:8.0

# Environment variables can also be set here, 
# but it's better to keep them in docker-compose.yml or a .env file
# ENV MYSQL_DATABASE=ngodb

# Copy the initialization script to the container
COPY init.sql /docker-entrypoint-initdb.d/

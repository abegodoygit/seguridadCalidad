# Usa una imagen base de Node.js para construir la aplicación
FROM node:18 AS build

# Establece el directorio de trabajo
WORKDIR /app

# Copia los archivos de la aplicación
COPY . .

# Instala las dependencias y construye la aplicación
RUN npm install && npm run build -- -c production --base-href ./

# Usa una imagen base de NGINX para servir la aplicación
FROM nginx:alpine

# Copia los archivos generados en el directorio de construcción de Angular
COPY --from=build /app/dist/seguridad /usr/share/nginx/html

# Expone el puerto
EXPOSE 80

# Arranca NGINX
CMD ["nginx", "-g", "daemon off;"]

# Estágio 1: Construção
FROM node:20-alpine AS build

WORKDIR /app

# Copia arquivos de dependências
COPY package*.json ./

# Instala as dependências de forma limpa
RUN npm ci

# Copia todo o código-fonte
COPY . .

# Compila os arquivos de produção (gera a pasta dist/)
RUN npm run build

# Estágio 2: Execução (servidor de produção estável e leve)
FROM nginx:stable-alpine

# Copia a configuração customizada do Nginx para evitar problemas de roteamento
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copia os arquivos estáticos compilados do estágio anterior para o diretório do Nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Expõe a porta 80 do container
EXPOSE 80

# Inicia o servidor Nginx
CMD ["nginx", "-g", "daemon off;"]

# Базовый образ Node.js
FROM node:20-alpine

# Рабочая директория в контейнере
WORKDIR /app

# Копируем package.json и package-lock.json
COPY package*.json ./

# Устанавливаем зависимости
RUN npm ci

# Копируем весь код
COPY . .

# Собираем проект
RUN npm run build

# Открываем порт
EXPOSE 3000

# Запускаем сервер
CMD ["node", "dist/main"]
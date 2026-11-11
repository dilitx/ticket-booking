# TicketBooking — система бронирования билетов

Веб-приложение для бронирования билетов на мероприятия.

##  Технологии

### Backend
- NestJS
- TypeORM
- PostgreSQL
- JWT-аутентификация
- class-validator (DTO)

### Frontend
- Vue 3
- Pinia
- Vue Router
- TypeScript
- Axios

### Инфраструктура
- Docker + Docker Compose
- Nginx
- pgAdmin

##  Быстрый старт

### Требования
- Docker и Docker Compose
- Node.js 20+ (для локальной разработки)

### Запуск через Docker
Клонировать репозиторий

git clone <URL_РЕПОЗИТОРИЯ> cd ticket-booking
Скопировать .env

cp backend/.env.example backend/.env
Запустить все сервисы

docker-compose up --build
Открыть в браузере

Frontend: http://localhost:8080

Backend API: http://localhost:3000

pgAdmin: http://localhost:5050

### Локальная разработка

```bash
# Backend
cd backend
npm install
npm run start:dev

# Frontend (в другом терминале)
cd frontend
npm install
npm run dev

Тесты
cd backend
npm test

Структура проекта
ticket-booking/
├── backend/          # NestJS API
│   ├── src/
│   │   ├── entities/     # Сущности БД
│   │   ├── common/       # Общие модули (guards, decorators, schemas)
│   │   └── migrations/   # Миграции TypeORM
│   └── docker-compose.yml
├── frontend/         # Vue 3 приложение
│   └── src/
├── docker-compose.yml
├── README.md
└── ПЛАН_ВЫПУСКА.md

Роли
user — обычный пользователь (просмотр, бронирование)
organizer — организатор (создание мероприятий)
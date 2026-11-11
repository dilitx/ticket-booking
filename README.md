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

### Требования
- Docker и Docker Compose
- Node.js 20+ (для локальной разработки)

### Запуск через Docker

**1. Клонировать репозиторий**

```bash
git clone <URL_РЕПОЗИТОРИЯ>
cd ticket-booking
```

**2. Скопировать .env**

```bash
cp backend/.env.example backend/.env
```

**3. Запустить все сервисы**

```bash
docker-compose up --build
```

**4. Открыть в браузере**

- Frontend: http://localhost:8080
- Backend API: http://localhost:3000
- pgAdmin: http://localhost:5050

### Локальная разработка

**Backend:**

```bash
cd backend
npm install
npm run start:dev
```

**Frontend (в другом терминале):**

```bash
cd frontend
npm install
npm run dev
```

## Тесты

```bash
cd backend
npm test
```

## Структура проекта

```
ticket-booking/
├── backend/
│   ├── src/
│   │   ├── entities/
│   │   ├── common/
│   │   └── migrations/
│   └── package.json
├── frontend/
│   └── src/
├── docker-compose.yml
├── README.md
└── ПЛАН_ВЫПУСКА.md
```

##  Роли

- **user** — обычный пользователь (просмотр, бронирование)
- **organizer** — организатор (создание мероприятий)


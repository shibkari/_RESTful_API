# Express.js REST API Server

REST API сервер побудований на базі **Express.js**, що надає два ресурси: `users` (користувачі) та `articles` (статті). Сервер підтримує повний набір CRUD-операцій та містить централізовану обробку помилок.

---

## Структура проекту

```
├── app.js                      # Точка входу, налаштування Express
├── routes/
│   ├── usersRoutes.js          # Маршрути для користувачів
│   └── articlesRoutes.js       # Маршрути для статей
├── controllers/
│   ├── usersController.js      # Логіка обробки запитів користувачів
│   └── articlesController.js   # Логіка обробки запитів статей
├── data/
│   └── store.js                # In-memory сховище даних
├── middleware/
│   └── errorMiddleware.js      # Middleware для обробки помилок
└── package.json
```

---

## Встановлення та запуск

### 1. Клонування репозиторію

```bash
git clone <url-репозиторію>
cd lesson60
```

### 2. Встановлення залежностей

```bash
npm install
```

### 3. Запуск сервера

**Режим розробки** (з автоматичним перезапуском через nodemon):

```bash
npm run dev
```

**Продакшн режим:**

```bash
npm start
```

Сервер запуститься на порту **3000**: `http://localhost:3000`

### 4. Запуск тестів

```bash
npm test
```

З покриттям коду:

```bash
npm run test:coverage
```

---

## Маршрути API

### Кореневий маршрут

| Метод | URL | Опис                     | Відповідь |
| ----- | --- | ------------------------ | --------- |
| GET   | `/` | Перевірка роботи сервера | `200 OK`  |

---

### Користувачі `/users`

| Метод  | URL              | Опис                              | Тіло запиту            | Відповідь                                      |
| ------ | ---------------- | --------------------------------- | ---------------------- | ---------------------------------------------- |
| GET    | `/users`         | Отримати список всіх користувачів | —                      | `200 OK`                                       |
| POST   | `/users`         | Створити нового користувача       | `{ "name": "string" }` | `201 Created`                                  |
| GET    | `/users/:userId` | Отримати користувача за ID        | —                      | `200 OK` / `404 Not Found`                     |
| PUT    | `/users/:userId` | Оновити користувача за ID         | `{ "name": "string" }` | `200 OK` / `404 Not Found` / `400 Bad Request` |
| DELETE | `/users/:userId` | Видалити користувача за ID        | —                      | `204 No Content` / `404 Not Found`             |

#### Приклади запитів

```bash
# Отримати всіх користувачів
GET http://localhost:3000/users

# Отримати користувача з ID 1
GET http://localhost:3000/users/1

# Створити користувача
POST http://localhost:3000/users
Content-Type: application/json
{ "name": "John" }

# Оновити користувача
PUT http://localhost:3000/users/1
Content-Type: application/json
{ "name": "John Updated" }

# Видалити користувача
DELETE http://localhost:3000/users/1
```

---

### Статті `/articles`

| Метод  | URL                    | Опис                        | Тіло запиту             | Відповідь                                      |
| ------ | ---------------------- | --------------------------- | ----------------------- | ---------------------------------------------- |
| GET    | `/articles`            | Отримати список всіх статей | —                       | `200 OK`                                       |
| POST   | `/articles`            | Створити нову статтю        | `{ "title": "string" }` | `201 Created`                                  |
| GET    | `/articles/:articleId` | Отримати статтю за ID       | —                       | `200 OK` / `404 Not Found`                     |
| PUT    | `/articles/:articleId` | Оновити статтю за ID        | `{ "title": "string" }` | `200 OK` / `404 Not Found` / `400 Bad Request` |
| DELETE | `/articles/:articleId` | Видалити статтю за ID       | —                       | `204 No Content` / `404 Not Found`             |

#### Приклади запитів

```bash
# Отримати всі статті
GET http://localhost:3000/articles

# Отримати статтю з ID 1
GET http://localhost:3000/articles/1

# Створити статтю
POST http://localhost:3000/articles
Content-Type: application/json
{ "title": "My First Article" }

# Оновити статтю
PUT http://localhost:3000/articles/1
Content-Type: application/json
{ "title": "Updated Title" }

# Видалити статтю
DELETE http://localhost:3000/articles/1
```

---

## Коди відповідей

| Код                         | Опис                                         |
| --------------------------- | -------------------------------------------- |
| `200 OK`                    | Запит виконано успішно                       |
| `201 Created`               | Ресурс успішно створено                      |
| `204 No Content`            | Ресурс успішно видалено (без тіла відповіді) |
| `400 Bad Request`           | Відсутнє обов'язкове поле в тілі запиту      |
| `404 Not Found`             | Ресурс або маршрут не знайдено               |
| `500 Internal Server Error` | Внутрішня помилка сервера                    |

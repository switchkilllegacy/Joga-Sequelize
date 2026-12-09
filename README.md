# Joga Sequelize

A small REST API for a yoga blog, built with **Node.js**, **Express** and **Sequelize** (MySQL). The code is organised in layers (Repository → Service → Controller → Router) and the dependencies are wired together with Dependency Injection.

> 📚 This project is a school assignment and is made for learning purposes only.

## Features

- List all articles and view a single article by its slug (with author and tags)
- List all authors and view an author with their articles (and the articles' tags)
- Articles have tags (many-to-many relation through `ArticleTags`)
- Admin endpoints for creating, reading, updating and deleting articles, with input validation
- Central error handler that returns consistent JSON errors
- Database schema managed with Sequelize migrations; demo data added with seeders

## Tech stack

| Part          | Technology                    |
| ------------- | ----------------------------- |
| Runtime       | Node.js                       |
| Web framework | Express 5                     |
| ORM           | Sequelize 6 + `sequelize-cli` |
| Database      | MySQL (via `mysql2`)          |
| Configuration | `dotenv`                      |

## Architecture

```
Router  →  Controller  →  Service  →  Repository  →  Sequelize model
(routes)   (HTTP)         (validation,  (database
                           business      queries)
                           logic)
```

- **Repository** – only database queries and CRUD operations.
- **Service** – validates input and handles "not found" cases; it does not depend on Express.
- **Controller** – handles HTTP requests and responses and passes errors to `next()`.
- **Router** – maps URLs to controller methods.
- **`Application`** (`app.js`) – creates all classes and injects their dependencies.
- **`ErrorHandler`** (`middleware/errorHandler.js`) – turns errors into JSON responses.

## Project structure

```
.
├── index.js                      # Starts the server
├── app.js                        # Application class (middleware, DI, routes)
├── KONTROLL.md                   # Notes about checking the refactored app (Estonian)
├── .sequelizerc                  # sequelize-cli configuration
├── config/
│   ├── config.js                 # Settings for sequelize-cli
│   └── database.js               # Sequelize connection used by the app
├── controllers/
│   ├── ArticleController.js
│   ├── AuthorController.js
│   └── admin/
│       └── ArticleAdminController.js
├── middleware/
│   └── errorHandler.js
├── migrations/                   # Database schema changes
├── models/                       # Article, Author, Tag, ArticleTag
├── repositories/
│   ├── ArticleRepository.js
│   └── AuthorRepository.js
├── routes/
│   ├── ArticleRouter.js
│   ├── ArticleAdminRouter.js
│   └── AuthorRouter.js
├── seeders/                      # Demo articles, authors, tags and article-tag links
└── services/
    ├── ArticleService.js
    └── AuthorService.js
```

## Getting started

### 1. Requirements

- Node.js (a recent LTS version)
- A running MySQL server

### 2. Install dependencies

```bash
npm install
```

### 3. Create the database and user

```sql
CREATE DATABASE joga_sequelize;
CREATE USER 'joga_app'@'localhost' IDENTIFIED BY 'your_password';
GRANT ALL PRIVILEGES ON joga_sequelize.* TO 'joga_app'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
DB_USER=joga_app
DB_PASSWORD=your_password
DB_NAME=joga_sequelize
DB_HOST=127.0.0.1
DB_DRIVER=mysql
```

### 5. Run migrations and seeders

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 6. Start the server

```bash
node index.js
```

The server runs at <http://localhost:3026>.

## API endpoints

### Public

| Method | Endpoint          | Description                                                  |
| ------ | ----------------- | ------------------------------------------------------------ |
| GET    | `/`               | Get all articles                                             |
| GET    | `/articles`       | Get all articles (same as `/`)                               |
| GET    | `/article/:slug`  | Get one article with its author and tags                     |
| GET    | `/authors`        | Get all authors                                              |
| GET    | `/author/:id`     | Get an author with their articles and the articles' tags     |

### Admin

| Method | Endpoint                      | Description                    |
| ------ | ----------------------------- | ------------------------------ |
| POST   | `/admin/article/create`       | Create a new article (`201`)   |
| GET    | `/admin/article/edit/:id`     | Get an article by id           |
| POST   | `/admin/article/edit/:id`     | Update an article (partial)    |
| POST   | `/admin/article/delete/:id`   | Delete an article              |

#### Example: create an article

```http
POST /admin/article/create
Content-Type: application/json

{
  "name": "Evening stretch",
  "slug": "evening-stretch",
  "image": "evening.jpg",
  "body": "<p>Relax before bed.</p>",
  "published": "2026-10-20 18:00:00",
  "author_id": 2
}
```

Validation rules:

- `name`, `slug`, `image`, `body` and `published` are required when creating an article.
- `name`, `slug`, `image` and `body` must be non-empty strings; `published` must be a valid date.
- `author_id` is optional and must be a positive integer or `null`.
- Unsupported fields are rejected.
- When updating, at least one valid field must be sent.

### Error responses

Errors are returned as JSON:

```json
{ "error": "Article with id \"99\" not found" }
```

| Status | Meaning                                             |
| ------ | --------------------------------------------------- |
| 400    | Invalid ID or invalid article data                  |
| 404    | Article or author not found                         |
| 500    | Unexpected server error (message is hidden)         |

## Database model

- **Article** – `id`, `name`, `slug` (unique), `image`, `body`, `published`, `author_id`
- **Author** – `id`, `name`
- **Tag** – `id`, `name`
- **ArticleTag** – join table linking articles and tags (`articleId`, `tagId`)

Relations:

- An author **has many** articles; an article **belongs to** one author (`articles.author_id` has a foreign key to `Authors`, `ON DELETE SET NULL`)
- An article **belongs to many** tags through `ArticleTag`; deleting an article also removes its links in `ArticleTags`

## Notes

- This is a learning project; the admin endpoints are **not protected** by authentication.

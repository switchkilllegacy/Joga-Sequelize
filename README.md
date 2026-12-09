# Joga Sequelize

A small REST API for a yoga blog, built with **Node.js**, **Express** and **Sequelize** (MySQL).

> 📚 This project is a school assignment and is made for learning purposes only.

## Features

- List all articles and view a single article by its slug
- View an author together with their articles
- Articles have tags (many-to-many relation through `ArticleTags`)
- Admin endpoints for creating, editing and deleting articles, with input validation
- Database schema managed with Sequelize migrations and demo data added with seeders

## Tech stack

| Part            | Technology                 |
| --------------- | -------------------------- |
| Runtime         | Node.js                    |
| Web framework   | Express 5                  |
| ORM             | Sequelize 6 + `sequelize-cli` |
| Database        | MySQL (via `mysql2`)       |
| Configuration   | `dotenv`                   |

## Project structure

```
.
├── index.js                  # App entry point
├── .sequelizerc              # sequelize-cli configuration
├── config/
│   └── config.js             # Database connection settings
├── controllers/
│   ├── article.js            # Public article endpoints
│   ├── author.js             # Author endpoint
│   └── admin/
│       └── articles.js       # Admin CRUD for articles
├── migrations/               # Database schema changes
├── models/                   # Article, Author, Tag, ArticleTag
├── routes/
│   ├── article.js
│   ├── author.js
│   └── admin/
│       └── article.js
└── seeders/                  # Demo articles, authors, tags and article-tag links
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
DB_PASSWORD=your_password
```

The database name (`joga_sequelize`), user (`joga_app`) and host (`127.0.0.1:3306`) are set in `config/config.js` and `index.js`.

### 5. Run migrations and seeders

```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

### 6. Start the server

```bash
node index.js
```

The server runs at <http://localhost:3000>.

## API endpoints

### Public

| Method | Endpoint             | Description                                      |
| ------ | -------------------- | ------------------------------------------------ |
| GET    | `/`                  | Get all articles                                 |
| GET    | `/article/:slug`     | Get one article with its author and tags         |
| GET    | `/author/:id`        | Get an author with all of their articles         |

### Admin

| Method | Endpoint                    | Description                                         |
| ------ | --------------------------- | --------------------------------------------------- |
| POST   | `/admin/article/create`     | Create a new article                                |
| GET    | `/admin/article/edit/:id`   | Get an article (with author and tags) and all authors for editing |
| POST   | `/admin/article/edit/:id`   | Update an article                                   |
| DELETE | `/admin/article/delete/:id` | Delete an article                                   |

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

- `name`, `slug`, `image` and `body` are required.
- `published` is optional (defaults to the current time).
- `author_id` is optional, but must refer to an existing author if given.
- A duplicate `slug` returns `409 Conflict`.

## Database model

- **Article** — `id`, `name`, `slug` (unique), `image`, `body`, `published`, `author_id`
- **Author** — `id`, `name`
- **Tag** — `id`, `name`
- **ArticleTag** — join table linking articles and tags (`articleId`, `tagId`)

Relations:

- An author **has many** articles; an article **belongs to** one author
- An article **belongs to many** tags through `ArticleTag`

## Notes

- This is a learning project; the admin endpoints are **not protected** by authentication.

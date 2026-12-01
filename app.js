const express = require('express');

const ArticleRepository = require('./repositories/ArticleRepository');
const ArticleService = require('./services/ArticleService');
const ArticleController = require('./controllers/ArticleController');
const ArticleAdminController = require('./controllers/admin/ArticleAdminController');
const ArticleRouter = require('./routes/ArticleRouter');
const ArticleAdminRouter = require('./routes/ArticleAdminRouter');
const AuthorRepository = require('./repositories/AuthorRepository');
const AuthorService = require('./services/AuthorService');
const AuthorController = require('./controllers/AuthorController');
const AuthorRouter = require('./routes/AuthorRouter');
const ErrorHandler = require('./middleware/errorHandler');

class Application {
  constructor(database) {
    this.database = database;
    this.app = express();

    this.configureMiddleware();
    this.errorHandler = new ErrorHandler();
    this.configureRoutes();
  }

  configureMiddleware() {
    this.app.use(express.json());

    this.app.use(
      express.urlencoded({
        extended: true,
      }),
    );
  }

  configureRoutes() {
    const articleRepository = new ArticleRepository(
      this.database.Article,
      this.database.Author,
      this.database.Tag,
    );
    const articleService = new ArticleService(articleRepository);
    const articleController = new ArticleController(articleService);
    const articleRouter = new ArticleRouter(articleController);
    const articleAdminController = new ArticleAdminController(articleService);
    const articleAdminRouter = new ArticleAdminRouter(articleAdminController);

    const authorRepository = new AuthorRepository(
      this.database.Author,
      this.database.Article,
      this.database.Tag,
    );
    const authorService = new AuthorService(authorRepository);
    const authorController = new AuthorController(authorService);
    const authorRouter = new AuthorRouter(authorController);

    this.app.use('/', articleRouter.getRouter());
    this.app.use('/', articleAdminRouter.getRouter());
    this.app.use('/', authorRouter.getRouter());
    this.app.use(this.errorHandler.handleError);
  }

  getApp() {
    return this.app;
  }
}

module.exports = Application;

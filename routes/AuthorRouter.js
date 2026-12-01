const express = require('express');

class AuthorRouter {
  constructor(authorController) {
    this.router = express.Router();
    this.authorController = authorController;

    this.configureRoutes();
  }

  configureRoutes() {
    this.router.get('/authors', this.authorController.getAllAuthors);
    this.router.get('/author/:id', this.authorController.getAuthorArticles);
  }

  getRouter() {
    return this.router;
  }
}

module.exports = AuthorRouter;

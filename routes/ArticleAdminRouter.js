const express = require('express');

class ArticleAdminRouter {
  constructor(articleAdminController) {
    this.router = express.Router();
    this.articleAdminController = articleAdminController;

    this.configureRoutes();
  }

  configureRoutes() {
    this.router.post(
      '/admin/article/create',
      this.articleAdminController.createArticle,
    );
    this.router.get(
      '/admin/article/edit/:id',
      this.articleAdminController.getArticleById,
    );
    this.router.post(
      '/admin/article/edit/:id',
      this.articleAdminController.updateArticle,
    );
    this.router.post(
      '/admin/article/delete/:id',
      this.articleAdminController.deleteArticle,
    );
  }

  getRouter() {
    return this.router;
  }
}

module.exports = ArticleAdminRouter;

const parseArticleId = (idParam) => {
  const id = Number(idParam);

  if (!/^\d+$/.test(idParam) || !Number.isSafeInteger(id) || id <= 0) {
    const error = new Error('Article ID must be a positive integer');
    error.statusCode = 400;
    throw error;
  }

  return id;
};

class ArticleAdminController {
  constructor(articleService) {
    this.articleService = articleService;
  }

  createArticle = async (req, res, next) => {
    try {
      const article = await this.articleService.createArticle(req.body);

      res.status(201).json({ article });
    } catch (error) {
      next(error);
    }
  };

  getArticleById = async (req, res, next) => {
    try {
      const id = parseArticleId(req.params.id);
      const article = await this.articleService.getArticleById(id);

      res.status(200).json({ article });
    } catch (error) {
      next(error);
    }
  };

  updateArticle = async (req, res, next) => {
    try {
      const id = parseArticleId(req.params.id);
      const article = await this.articleService.updateArticle(id, req.body);

      res.status(200).json({ article });
    } catch (error) {
      next(error);
    }
  };

  deleteArticle = async (req, res, next) => {
    try {
      const id = parseArticleId(req.params.id);
      await this.articleService.deleteArticle(id);

      res.status(200).json({ message: 'Article deleted successfully' });
    } catch (error) {
      next(error);
    }
  };
}

module.exports = ArticleAdminController;

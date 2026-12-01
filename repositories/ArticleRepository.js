class ArticleRepository {
  constructor(ArticleModel, AuthorModel, TagModel) {
    this.Article = ArticleModel;
    this.Author = AuthorModel;
    this.Tag = TagModel;
  }

  findAll = async () => {
    return await this.Article.findAll();
  };

  findBySlug = async (slug) => {
    return await this.Article.findOne({
      where: { slug },
      include: [
        {
          model: this.Author,
          as: 'author',
        },
        {
          model: this.Tag,
          as: 'tags',
        },
      ],
    });
  };

  create = async (articleData) => {
    return await this.Article.create(articleData);
  };

  findByPk = async (id) => {
    return await this.Article.findByPk(id);
  };

  updateByPk = async (id, articleData) => {
    const article = await this.Article.findByPk(id);

    if (!article) {
      return null;
    }

    return await article.update(articleData);
  };

  deleteByPk = async (id) => {
    return await this.Article.destroy({
      where: { id },
    });
  };
}

module.exports = ArticleRepository;

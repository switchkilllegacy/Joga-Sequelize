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
}

module.exports = ArticleRepository;

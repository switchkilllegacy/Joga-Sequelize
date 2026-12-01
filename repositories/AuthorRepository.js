class AuthorRepository {
  constructor(AuthorModel, ArticleModel) {
    this.Author = AuthorModel;
    this.Article = ArticleModel;
  }

  findAll = async () => {
    return await this.Author.findAll();
  };

  findByPk = async (id) => {
    return await this.Author.findByPk(id, {
      include: [
        {
          model: this.Article,
          as: 'articles',
          attributes: ['id', 'name'],
        },
      ],
    });
  };
}

module.exports = AuthorRepository;

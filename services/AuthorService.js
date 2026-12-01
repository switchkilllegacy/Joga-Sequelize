class AuthorService {
  constructor(authorRepository) {
    this.authorRepository = authorRepository;
  }

  getAllAuthors = async () => {
    return await this.authorRepository.findAll();
  };

  getAuthorArticles = async (id) => {
    const author = await this.authorRepository.findByPk(id);

    if (!author) {
      const error = new Error(`Author with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return author;
  };
}

module.exports = AuthorService;

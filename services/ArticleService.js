const ARTICLE_FIELDS = [
  'name',
  'slug',
  'image',
  'body',
  'published',
  'author_id',
];
const REQUIRED_ARTICLE_FIELDS = ['name', 'slug', 'image', 'body', 'published'];

const badRequest = (message) => {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
};

const validateArticleData = (data, partial = false) => {
  if (!data || typeof data !== 'object' || Array.isArray(data)) {
    throw badRequest('Article data must be an object');
  }

  const fields = Object.keys(data);
  if (fields.some((field) => !ARTICLE_FIELDS.includes(field))) {
    throw badRequest('Article data contains unsupported fields');
  }

  if (partial && fields.length === 0) {
    throw badRequest('At least one article field must be provided');
  }

  if (
    !partial &&
    REQUIRED_ARTICLE_FIELDS.some(
      (field) => !Object.prototype.hasOwnProperty.call(data, field),
    )
  ) {
    throw badRequest(
      'Article name, slug, image, body, and published are required',
    );
  }

  const validatedData = {};

  for (const field of fields) {
    const value = data[field];

    if (['name', 'slug', 'image', 'body'].includes(field)) {
      if (typeof value !== 'string' || value.trim().length === 0) {
        throw badRequest(`${field} must be a non-empty string`);
      }
      validatedData[field] = value;
      continue;
    }

    if (field === 'published') {
      if (
        typeof value !== 'string' ||
        value.trim().length === 0 ||
        Number.isNaN(Date.parse(value))
      ) {
        throw badRequest('published must be a valid date');
      }
      validatedData[field] = value;
      continue;
    }

    if (field === 'author_id') {
      if (value === null || value === '') {
        validatedData[field] = null;
        continue;
      }

      const authorId = Number(value);
      if (
        (typeof value !== 'number' && typeof value !== 'string') ||
        (typeof value === 'string' && !/^\d+$/.test(value)) ||
        !Number.isSafeInteger(authorId) ||
        authorId <= 0
      ) {
        throw badRequest('author_id must be a positive integer or null');
      }
      validatedData[field] = authorId;
    }
  }

  return validatedData;
};

class ArticleService {
  constructor(articleRepository) {
    this.articleRepository = articleRepository;
  }

  getAllArticles = async () => {
    return await this.articleRepository.findAll();
  };

  getArticleBySlug = async (slug) => {
    const article = await this.articleRepository.findBySlug(slug);

    if (!article) {
      const error = new Error(`Article with slug "${slug}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return article;
  };

  createArticle = async (articleData) => {
    return await this.articleRepository.create(
      validateArticleData(articleData),
    );
  };

  getArticleById = async (id) => {
    const article = await this.articleRepository.findByPk(id);

    if (!article) {
      const error = new Error(`Article with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return article;
  };

  updateArticle = async (id, articleData) => {
    const article = await this.articleRepository.updateByPk(
      id,
      validateArticleData(articleData, true),
    );

    if (!article) {
      const error = new Error(`Article with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }

    return article;
  };

  deleteArticle = async (id) => {
    const deletedCount = await this.articleRepository.deleteByPk(id);

    if (deletedCount === 0) {
      const error = new Error(`Article with id "${id}" not found`);
      error.statusCode = 404;
      throw error;
    }
  };
}

module.exports = ArticleService;

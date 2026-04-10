const { ZodError } = require('zod');

/**
 * Creates a validation middleware from a Zod schema.
 * Validates req.body against the schema.
 */
function validate(schema) {
  return (req, res, next) => {
    try {
      schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const messages = error.errors.map((e) => e.message).join(', ');
        return res.status(400).json({
          success: false,
          error: messages,
        });
      }
      next(error);
    }
  };
}

module.exports = validate;

/**
 * Global error handling middleware.
 * Catches all unhandled errors and returns a consistent JSON response.
 */
function errorHandler(err, req, res, next) {
  console.error('❌ Error:', err.message || err);

  // Multer file size error
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(400).json({
      success: false,
      error: 'حجم الملف كبير جداً. الحد الأقصى 5 ميغابايت',
    });
  }

  // Multer file type error
  if (err.message && err.message.includes('نوع الملف')) {
    return res.status(400).json({
      success: false,
      error: err.message,
    });
  }

  // Prisma known request error
  if (err.code === 'P2002') {
    return res.status(409).json({
      success: false,
      error: 'هذا العنصر موجود بالفعل',
    });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({
      success: false,
      error: 'العنصر المطلوب غير موجود',
    });
  }

  const statusCode = err.statusCode || 500;
  res.status(statusCode).json({
    success: false,
    error: err.message || 'حدث خطأ في الخادم',
  });
}

module.exports = errorHandler;

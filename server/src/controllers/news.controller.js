const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

/**
 * GET /api/news
 * Returns active news articles ordered by creation date.
 */
async function getAll(req, res, next) {
  try {
    const news = await prisma.news.findMany({
      where: {
        OR: [
          { expiresAt: null },
          { expiresAt: { gt: new Date() } }
        ]
      },
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: news });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/news
 * Create a new news article (admin only).
 */
async function create(req, res, next) {
  try {
    const { title, content, expiresAt } = req.body;
    const image = req.file ? req.file.path : null;
    
    // Parse expiration date or keep null
    let parsedExpiresAt = null;
    if (expiresAt && expiresAt.trim() !== '') {
      parsedExpiresAt = new Date(expiresAt);
    }

    const news = await prisma.news.create({
      data: { title, content, image, expiresAt: parsedExpiresAt },
    });

    res.status(201).json({ success: true, data: news });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/news/:id
 * Update an existing news article (admin only).
 */
async function update(req, res, next) {
  try {
    const { id } = req.params;
    const { title, content, expiresAt } = req.body;
    const updateData = {};

    if (title) updateData.title = title;
    if (content) updateData.content = content;
    
    // Explicit condition check so empty string removes the expiry
    if (expiresAt !== undefined) {
      if (expiresAt && expiresAt.trim() !== '') {
        updateData.expiresAt = new Date(expiresAt);
      } else {
        updateData.expiresAt = null;
      }
    }

    if (req.file) {
      updateData.image = req.file.path;
    }

    const news = await prisma.news.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    res.json({ success: true, data: news });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/news/:id
 * Delete a news article and its image (admin only).
 */
async function remove(req, res, next) {
  try {
    const { id } = req.params;

    const news = await prisma.news.findUnique({ where: { id: parseInt(id) } });
    // Delete associated image (handled by Cloudinary if we add deletion logic, skipping for now)

    await prisma.news.delete({ where: { id: parseInt(id) } });

    res.json({ success: true, message: 'تم حذف الخبر بنجاح' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, create, update, remove };

const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * GET /api/partners
 * Returns all partners ordered by creation date.
 */
async function getAll(req, res, next) {
  try {
    const partners = await prisma.partner.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: partners });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/partners
 * Create a new partner (admin only).
 */
async function create(req, res, next) {
  try {
    const { title, description, discount, contact } = req.body;

    const partner = await prisma.partner.create({
      data: { title, description, discount, contact: contact || null },
    });

    res.status(201).json({ success: true, data: partner });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/partners/:id
 * Update an existing partner (admin only).
 */
async function update(req, res, next) {
  try {
    const { id } = req.params;
    const { title, description, discount, contact } = req.body;
    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (discount !== undefined) updateData.discount = discount;
    if (contact !== undefined) updateData.contact = contact;

    const partner = await prisma.partner.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    res.json({ success: true, data: partner });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/partners/:id
 * Delete a partner (admin only).
 */
async function remove(req, res, next) {
  try {
    const { id } = req.params;
    await prisma.partner.delete({ where: { id: parseInt(id) } });
    res.json({ success: true, message: 'تم حذف الشريك بنجاح' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, create, update, remove };

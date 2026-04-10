const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

/**
 * GET /api/services
 * Returns all services.
 */
async function getAll(req, res, next) {
  try {
    const services = await prisma.service.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: services });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/services
 * Create a new service (admin only).
 */
async function create(req, res, next) {
  try {
    const { title, description, icon } = req.body;

    const service = await prisma.service.create({
      data: { title, description, icon },
    });

    res.status(201).json({ success: true, data: service });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/services/:id
 * Update an existing service (admin only).
 */
async function update(req, res, next) {
  try {
    const { id } = req.params;
    const { title, description, icon } = req.body;
    const updateData = {};

    if (title !== undefined) updateData.title = title;
    if (description !== undefined) updateData.description = description;
    if (icon !== undefined) updateData.icon = icon;

    const service = await prisma.service.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    res.json({ success: true, data: service });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/services/:id
 * Delete a service (admin only).
 */
async function remove(req, res, next) {
  try {
    const { id } = req.params;
    await prisma.service.delete({ where: { id: parseInt(id) } });
    res.json({ success: true, message: 'تم حذف الخدمة بنجاح' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, create, update, remove };

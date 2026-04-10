const { PrismaClient } = require('@prisma/client');
const fs = require('fs');
const path = require('path');

const prisma = new PrismaClient();

/**
 * GET /api/staff
 * Returns all staff members ordered by creation date.
 */
async function getAll(req, res, next) {
  try {
    const staff = await prisma.staff.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/staff
 * Create a new staff member (admin only).
 */
async function create(req, res, next) {
  try {
    const { name, specialization, role, education, workplace } = req.body;
    const image = req.file ? req.file.path : null;

    const staff = await prisma.staff.create({
      data: { 
        name, 
        specialization, 
        role: role || 'طبيب', 
        education: education || '', 
        workplace: workplace || '', 
        image 
      },
    });

    res.status(201).json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/staff/:id
 * Update an existing staff member (admin only).
 */
async function update(req, res, next) {
  try {
    const { id } = req.params;
    const { name, specialization, role, education, workplace } = req.body;
    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (specialization !== undefined) updateData.specialization = specialization;
    if (role !== undefined) updateData.role = role;
    if (education !== undefined) updateData.education = education;
    if (workplace !== undefined) updateData.workplace = workplace;

    if (req.file) {
      updateData.image = req.file.path;
    }

    const staff = await prisma.staff.update({
      where: { id: parseInt(id) },
      data: updateData,
    });

    res.json({ success: true, data: staff });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/staff/:id
 * Delete a staff member and their image (admin only).
 */
async function remove(req, res, next) {
  try {
    const { id } = req.params;

    // Delete associated image (handled by Cloudinary if we add deletion logic, skipping for now)

    await prisma.staff.delete({ where: { id: parseInt(id) } });

    res.json({ success: true, message: 'تم حذف عضو الطاقم بنجاح' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getAll, create, update, remove };

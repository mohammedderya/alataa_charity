const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * GET /api/schedule
 * Returns all schedule entries ordered by sortOrder (public).
 */
async function getSchedule(req, res, next) {
  try {
    const schedule = await prisma.schedule.findMany({
      orderBy: { sortOrder: 'asc' },
    });
    res.json({ success: true, data: schedule });
  } catch (error) {
    next(error);
  }
}

/**
 * POST /api/schedule
 * Create a new schedule entry (admin only).
 */
async function createSchedule(req, res, next) {
  try {
    const { day, time, isClosed, sortOrder } = req.body;
    const entry = await prisma.schedule.create({
      data: {
        day,
        time: isClosed ? 'مغلق' : time,
        isClosed: isClosed || false,
        sortOrder: sortOrder || 0,
      },
    });
    res.status(201).json({ success: true, data: entry });
  } catch (error) {
    next(error);
  }
}

/**
 * PUT /api/schedule/:id
 * Update a schedule entry (admin only).
 */
async function updateSchedule(req, res, next) {
  try {
    const { id } = req.params;
    const { day, time, isClosed, sortOrder } = req.body;
    const updateData = {};

    if (day !== undefined) updateData.day = day;
    if (time !== undefined) updateData.time = time;
    if (isClosed !== undefined) {
      updateData.isClosed = isClosed;
      if (isClosed) updateData.time = 'مغلق';
    }
    if (sortOrder !== undefined) updateData.sortOrder = sortOrder;

    const entry = await prisma.schedule.update({
      where: { id: parseInt(id) },
      data: updateData,
    });
    res.json({ success: true, data: entry });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/schedule/:id
 * Delete a schedule entry (admin only).
 */
async function deleteSchedule(req, res, next) {
  try {
    const { id } = req.params;
    await prisma.schedule.delete({ where: { id: parseInt(id) } });
    res.json({ success: true, message: 'تم حذف الموعد' });
  } catch (error) {
    next(error);
  }
}

module.exports = { getSchedule, createSchedule, updateSchedule, deleteSchedule };

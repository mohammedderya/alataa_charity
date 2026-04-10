const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

/**
 * POST /api/contact
 * Submit a contact form message (public).
 */
async function submitMessage(req, res, next) {
  try {
    const { name, email, message } = req.body;

    const msg = await prisma.message.create({
      data: { name, email, message },
    });

    res.status(201).json({
      success: true,
      message: 'تم إرسال رسالتك بنجاح',
      data: { id: msg.id },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * GET /api/messages
 * Returns all contact messages ordered by date (admin only).
 */
async function getAll(req, res, next) {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ success: true, data: messages });
  } catch (error) {
    next(error);
  }
}

/**
 * DELETE /api/messages/:id
 * Delete a contact message (admin only).
 */
async function remove(req, res, next) {
  try {
    const { id } = req.params;
    await prisma.message.delete({ where: { id: parseInt(id) } });
    res.json({ success: true, message: 'تم حذف الرسالة بنجاح' });
  } catch (error) {
    next(error);
  }
}

module.exports = { submitMessage, getAll, remove };

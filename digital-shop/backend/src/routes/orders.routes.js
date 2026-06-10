import { Router } from 'express';
import { OrdersController } from '../controllers/orders.controller.js';
import { authenticate } from '../middleware/auth.js';
import nodemailer from 'nodemailer';

const router = Router();

router.use(authenticate);

router.post('/', OrdersController.create);
router.get('/', OrdersController.getUserOrders);

router.post('/send-receipt', async (req, res) => {
  try {
    const { total, cardLast4, orderId } = req.body;
    const userEmail = req.user.email;

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"STORE!" <${process.env.MAIL_USER}>`,
      to: userEmail,
      subject: `Receipt for order #${orderId || 'new'}`,
      html: `
        <div style="font-family: 'Courier New', monospace; max-width: 500px; margin: 0 auto; padding: 24px; border: 2px solid #0a0a0a;">
          <h2 style="text-transform: uppercase; letter-spacing: 2px; margin: 0 0 16px;">STORE!</h2>
          <hr style="border: 1px solid #0a0a0a;">
          <p style="margin: 12px 0;"><strong>Order:</strong> #${orderId || 'new'}</p>
          <p style="margin: 12px 0;"><strong>Date:</strong> ${new Date().toLocaleString('ru-RU')}</p>
          <p style="margin: 12px 0;"><strong>Card:</strong> **** ${cardLast4 || '0000'}</p>
          <hr style="border: 1px solid #0a0a0a;">
          <p style="font-size: 18px; margin: 12px 0;"><strong>Total:</strong> ${total} RUB</p>
          <p style="font-size: 14px; color: #777; margin: 12px 0;">Status: PAID</p>
          <hr style="border: 1px solid #0a0a0a;">
          <p style="font-size: 12px; color: #777; margin: 12px 0;">Thank you for your purchase.</p>
          <p style="font-size: 12px; color: #777;">Digital goods are available in your profile.</p>
        </div>
      `
    });

    console.log('Receipt sent to:', userEmail);
    res.json({ message: 'Receipt sent to ' + userEmail });
  } catch (error) {
    console.error('Send receipt error:', error);
    res.status(500).json({ error: 'Failed to send receipt' });
  }
});

export default router;
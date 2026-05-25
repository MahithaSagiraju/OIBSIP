import cron from 'node-cron';
import Inventory from '../models/Inventory.js';
import { sendEmail } from '../config/nodemailer.js';
import { lowStockEmail } from '../utils/emailTemplates.js';

const startLowStockCron = () => {
  cron.schedule('*/30 * * * *', async () => {
    try {
      const lowStockItems = await Inventory.find({
        $expr: { $lte: ['$quantity', '$threshold'] },
      });
      if (lowStockItems.length > 0) {
        await sendEmail({
          to: process.env.ADMIN_EMAIL,
          ...lowStockEmail(lowStockItems),
        });
        console.log(`Low stock alert sent: ${lowStockItems.length} items`);
      }
    } catch (error) {
      console.error('Low stock cron error:', error.message);
    }
  });
  console.log('Low stock alert cron job started');
};

export default startLowStockCron;

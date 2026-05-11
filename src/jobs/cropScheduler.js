const cron = require('node-cron');
const { findDueReadyCrops } = require('../models/cropInstanceModel');
const { createTransaction } = require('../models/transactionModel');
const { runAsync } = require('../config/db');

const schedule = process.env.CRON_SCHEDULE || '*/1 * * * *';

async function processCropGrowth() {
  const now = new Date().toISOString();
  const dueCrops = await findDueReadyCrops(now);

  for (const crop of dueCrops) {
    await runAsync('UPDATE crop_instances SET state = ?, updated_at = ? WHERE id = ?;', [
      'ready',
      now,
      crop.id,
    ]);

    const bonusPoints = Math.max(1, Math.floor(crop.reward_points * 0.1));
    await createTransaction(crop.user_id, bonusPoints, 'maturity_bonus', `Bonus for ${crop.crop_name} maturity`);
  }

  if (dueCrops.length > 0) {
    console.log(`Processed ${dueCrops.length} crop(s) to ready state and issued maturity rewards.`);
  }
}

function startCropScheduler() {
  console.log(`Starting crop growth scheduler at schedule: ${schedule}`);
  cron.schedule(schedule, () => {
    processCropGrowth().catch((err) => {
      console.error('Crop scheduler error:', err);
    });
  });
}

module.exports = {
  startCropScheduler,
  processCropGrowth,
};

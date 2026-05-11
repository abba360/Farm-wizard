const { getById } = require('../models/cropTypeModel');
const {
  createCropInstance,
  findByUser,
  findByIdAndUser,
  markHarvested,
} = require('../models/cropInstanceModel');
const { createTransaction, findByUser: findTransactionsByUser } = require('../models/transactionModel');

function computeCropState(record) {
  const now = new Date();
  const readyAt = new Date(record.ready_at);

  if (record.harvested_at) {
    return 'harvested';
  }
  if (now >= readyAt) {
    return 'ready';
  }
  return 'growing';
}

async function plantCrop(userId, cropTypeId) {
  const cropType = await getById(cropTypeId);
  if (!cropType) {
    throw new Error('Crop type not found');
  }

  const plantedAt = new Date();
  const readyAt = new Date(plantedAt.getTime() + cropType.growth_minutes * 60 * 1000);

  const result = await createCropInstance(
    userId,
    cropTypeId,
    'growing',
    plantedAt.toISOString(),
    readyAt.toISOString()
  );

  return { id: result.lastID, type: cropType.name, plantedAt, readyAt };
}

async function getFarmStatus(userId) {
  const rows = await findByUser(userId);

  return rows.map((row) => {
    const state = computeCropState(row);
    const readyAt = new Date(row.ready_at);
    const plantedAt = new Date(row.planted_at);
    const now = new Date();
    const timeRemaining = state === 'growing' ? Math.max(0, Math.ceil((readyAt - now) / 1000)) : 0;

    return {
      id: row.id,
      cropType: row.crop_name,
      state,
      plantedAt: plantedAt.toISOString(),
      readyAt: readyAt.toISOString(),
      harvestedAt: row.harvested_at,
      rewardPoints: row.reward_points,
      timeRemainingSeconds: timeRemaining,
    };
  });
}

async function harvestCrop(userId, cropInstanceId) {
  const record = await findByIdAndUser(cropInstanceId, userId);

  if (!record) {
    throw new Error('Crop instance not found');
  }
  if (record.harvested_at) {
    throw new Error('Crop has already been harvested');
  }

  const state = computeCropState(record);
  if (state !== 'ready') {
    throw new Error('Crop is not ready for harvest');
  }

  const harvestedAt = new Date().toISOString();
  await markHarvested(cropInstanceId, harvestedAt);
  await createTransaction(userId, record.reward_points, 'harvest_reward', `Harvested ${record.crop_name}`);

  return { cropInstanceId, cropType: record.crop_name, reward: record.reward_points, harvestedAt };
}

async function getRewards(userId) {
  const transactions = await findTransactionsByUser(userId);
  const total = transactions.reduce((sum, tx) => sum + tx.amount, 0);

  return {
    totalPoints: total,
    transactions,
  };
}

module.exports = {
  plantCrop,
  getFarmStatus,
  harvestCrop,
  getRewards,
  computeCropState,
};

const { getAsync, allAsync, runAsync } = require('../config/db');

async function createCropInstance(userId, cropTypeId, state, plantedAt, readyAt) {
  return runAsync(
    `INSERT INTO crop_instances (user_id, crop_type_id, state, planted_at, ready_at)
      VALUES (?, ?, ?, ?, ?);`,
    [userId, cropTypeId, state, plantedAt, readyAt]
  );
}

async function findByUser(userId) {
  return allAsync(
    `SELECT ci.id, ci.user_id, ci.crop_type_id, ci.state, ci.planted_at, ci.ready_at, ci.harvested_at,
      ct.name AS crop_name, ct.growth_minutes, ct.reward_points
     FROM crop_instances ci
     JOIN crop_types ct ON ci.crop_type_id = ct.id
     WHERE ci.user_id = ?
     ORDER BY ci.planted_at DESC;`,
    [userId]
  );
}

async function findByIdAndUser(cropInstanceId, userId) {
  return getAsync(
    `SELECT ci.id, ci.user_id, ci.crop_type_id, ci.planted_at, ci.ready_at, ci.harvested_at,
      ct.name AS crop_name, ct.reward_points
     FROM crop_instances ci
     JOIN crop_types ct ON ci.crop_type_id = ct.id
     WHERE ci.id = ? AND ci.user_id = ?;`,
    [cropInstanceId, userId]
  );
}

async function markHarvested(cropInstanceId, harvestedAt) {
  return runAsync('UPDATE crop_instances SET harvested_at = ?, state = ? WHERE id = ?;', [harvestedAt, 'harvested', cropInstanceId]);
}

async function findDueReadyCrops(now) {
  return allAsync(
    `SELECT ci.id, ci.user_id, ci.crop_type_id, ci.state, ci.planted_at, ci.ready_at, ct.name AS crop_name, ct.reward_points
     FROM crop_instances ci
     JOIN crop_types ct ON ci.crop_type_id = ct.id
     WHERE ci.state != 'harvested' AND ci.ready_at <= ?;`,
    [now]
  );
}

module.exports = {
  createCropInstance,
  findByUser,
  findByIdAndUser,
  markHarvested,
  findDueReadyCrops,
};

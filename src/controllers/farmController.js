const { plantCrop, getFarmStatus, harvestCrop, getRewards } = require('../services/farmService');

async function plant(req, res, next) {
  try {
    const userId = req.user.userId;
    const { cropTypeId } = req.body;
    if (!cropTypeId) {
      return res.status(400).json({ error: 'cropTypeId is required' });
    }

    const planted = await plantCrop(userId, cropTypeId);
    res.status(201).json(planted);
  } catch (err) {
    next(err);
  }
}

async function farmStatus(req, res, next) {
  try {
    const userId = req.user.userId;
    const status = await getFarmStatus(userId);
    res.json({ farm: status });
  } catch (err) {
    next(err);
  }
}

async function harvest(req, res) {
  try {
    const userId = req.user.userId;
    const { cropInstanceId } = req.body;
    if (!cropInstanceId) {
      return res.status(400).json({ error: 'cropInstanceId is required' });
    }

    const harvestResult = await harvestCrop(userId, cropInstanceId);
    res.json(harvestResult);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

async function rewards(req, res, next) {
  try {
    const userId = req.user.userId;
    const rewardsData = await getRewards(userId);
    res.json(rewardsData);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  plant,
  farmStatus,
  harvest,
  rewards,
};

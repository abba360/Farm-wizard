const { getAsync, allAsync } = require('../config/db');

async function getById(id) {
  return getAsync('SELECT * FROM crop_types WHERE id = ?;', [id]);
}

async function getAll() {
  return allAsync('SELECT * FROM crop_types ORDER BY name;');
}

module.exports = {
  getById,
  getAll,
};

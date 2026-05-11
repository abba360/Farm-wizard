const express = require('express');
const { verifyJwt } = require('../middleware/auth');
const { plant, farmStatus, harvest, rewards } = require('../controllers/farmController');

const router = express.Router();
router.use(verifyJwt);

/**
 * @swagger
 * /plant:
 *   post:
 *     summary: Plant a new crop
 *     tags: [Farming]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cropTypeId
 *             properties:
 *               cropTypeId:
 *                 type: integer
 *                 description: ID of the crop type to plant (1=Wheat, 2=Corn, 3=Potato)
 *     responses:
 *       201:
 *         description: Crop planted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                   description: Crop instance ID
 *                 type:
 *                   type: string
 *                   description: Crop type name
 *                 plantedAt:
 *                   type: string
 *                   format: date-time
 *                 readyAt:
 *                   type: string
 *                   format: date-time
 *       400:
 *         description: Missing cropTypeId or invalid crop type
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/plant', plant);

/**
 * @swagger
 * /farm-status:
 *   get:
 *     summary: Get current farm status
 *     tags: [Farming]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Farm status retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 farm:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/CropInstance'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/farm-status', farmStatus);

/**
 * @swagger
 * /harvest:
 *   post:
 *     summary: Harvest a ready crop
 *     tags: [Farming]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cropInstanceId
 *             properties:
 *               cropInstanceId:
 *                 type: integer
 *                 description: ID of the crop instance to harvest
 *     responses:
 *       200:
 *         description: Crop harvested successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 cropInstanceId:
 *                   type: integer
 *                 cropType:
 *                   type: string
 *                 reward:
 *                   type: integer
 *                 harvestedAt:
 *                   type: string
 *                   format: date-time
 *       400:
 *         description: Crop not found, already harvested, or not ready
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.post('/harvest', harvest);

/**
 * @swagger
 * /rewards:
 *   get:
 *     summary: Get user's reward history and total points
 *     tags: [Farming]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Rewards retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 totalPoints:
 *                   type: integer
 *                   description: Total points earned
 *                 transactions:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Transaction'
 *       401:
 *         description: Unauthorized
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 */
router.get('/rewards', rewards);

module.exports = router;

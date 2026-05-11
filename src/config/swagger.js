const swaggerJSDoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const swaggerDefinition = {
  openapi: '3.0.0',
  info: {
    title: 'Farm Wizard API',
    version: '1.0.0',
    description: 'An Express-based backend for a farming game with user authentication, crop lifecycle management, reward tracking, and scheduled background processing.',
  },
  servers: [
    {
      url: 'http://localhost:4001',
      description: 'Development server',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
    schemas: {
      User: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'User ID',
          },
          username: {
            type: 'string',
            description: 'Username',
          },
          email: {
            type: 'string',
            description: 'Email address',
          },
        },
      },
      CropInstance: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'Crop instance ID',
          },
          cropType: {
            type: 'string',
            description: 'Type of crop',
          },
          state: {
            type: 'string',
            enum: ['growing', 'ready', 'harvested'],
            description: 'Current state of the crop',
          },
          plantedAt: {
            type: 'string',
            format: 'date-time',
            description: 'When the crop was planted',
          },
          readyAt: {
            type: 'string',
            format: 'date-time',
            description: 'When the crop will be ready',
          },
          harvestedAt: {
            type: 'string',
            format: 'date-time',
            description: 'When the crop was harvested',
          },
          rewardPoints: {
            type: 'integer',
            description: 'Points earned from harvesting',
          },
          timeRemainingSeconds: {
            type: 'integer',
            description: 'Seconds until crop is ready',
          },
        },
      },
      Transaction: {
        type: 'object',
        properties: {
          id: {
            type: 'integer',
            description: 'Transaction ID',
          },
          amount: {
            type: 'integer',
            description: 'Points amount',
          },
          type: {
            type: 'string',
            description: 'Transaction type',
          },
          description: {
            type: 'string',
            description: 'Transaction description',
          },
          created_at: {
            type: 'string',
            format: 'date-time',
            description: 'When the transaction was created',
          },
        },
      },
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'string',
            description: 'Error message',
          },
        },
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
};

const options = {
  swaggerDefinition,
  apis: ['./src/routes/*.js'], // Path to the API routes
};

const swaggerSpec = swaggerJSDoc(options);

module.exports = {
  swaggerUi,
  swaggerSpec,
};

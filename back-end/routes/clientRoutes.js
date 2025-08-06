const express = require('express');
const router = express.Router();
const {
  createClient,
  getClients,
  getClientById,
  updateClient,
  deleteClient,
} = require('../controllers/clientController');

const protect = require('../middleware/authMiddleware');

// All routes below require authentication
router.use(protect);

// Route: POST /api/clients — Create new client
router.post('/', createClient);

// Route: GET /api/clients — Get all clients
router.get('/', getClients);

// Route: GET /api/clients/:id — Get a single client
router.get('/:id', getClientById);

// Route: PUT /api/clients/:id — Update a client
router.put('/:id', updateClient);

// Route: DELETE /api/clients/:id — Delete a client
router.delete('/:id', deleteClient);

module.exports = router;

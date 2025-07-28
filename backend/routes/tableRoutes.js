import express from 'express';
import { protect } from '../middleware/auth.js';
import {
  getTables,
  getTable,
  createTable,
  updateTable,
  deleteTable,
  updateTableStatus
} from '../controllers/tableController.js';

const router = express.Router();

router.route('/')
  .get(protect, getTables)
  .post(protect, createTable);

router.route('/:id')
  .get(protect, getTable)
  .put(protect, updateTable)
  .delete(protect, deleteTable);

router.patch('/:id/status', protect, updateTableStatus);

export default router;
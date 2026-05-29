import express from 'express';
import {
  getLeads,
  getLeadById,
  createLead,
  updateLead,
  deleteLead,
  addNoteToLead,
  getAnalytics
} from '../controllers/leadController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/analytics').get(protect, getAnalytics);
router.route('/').get(protect, getLeads).post(createLead); // POST is public for contact form
router.route('/:id').get(protect, getLeadById).put(protect, updateLead).delete(protect, deleteLead);
router.route('/:id/notes').post(protect, addNoteToLead);

export default router;

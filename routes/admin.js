import express from 'express';
import { getAuditLogs } from '../controllers/auditLogController.js';
import { requireSuperadmin } from '../middleware/superadminMiddleware.js';

const router = express.Router();

router.get('/logs', requireSuperadmin, getAuditLogs);

export default router;

import express from 'express';
import { getSiteSettings, updateSiteSettings } from '../controllers/siteSettingsController.js';

const router = express.Router();

router.route('/').get(getSiteSettings).put(updateSiteSettings);

export default router;

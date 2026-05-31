import SiteSettings from '../models/SiteSettings.js';
import asyncHandler from '../utils/asyncHandler.js';

const DEFAULT_KEY = 'default';

export const getSiteSettings = asyncHandler(async (req, res) => {
  const siteKey = req.user.role === 'superadmin' ? DEFAULT_KEY : req.user.id;
  let settings = await SiteSettings.findOne({ siteKey });
  if (!settings) {
    settings = await SiteSettings.create({ 
      siteKey, 
      ownerId: req.user.id,
      siteName: req.user.role === 'superadmin' ? 'LUK666' : 'My Casino Brand'
    });
  }
  res.json({ success: true, data: settings });
});

export const updateSiteSettings = asyncHandler(async (req, res) => {
  const siteKey = req.user.role === 'superadmin' ? DEFAULT_KEY : req.user.id;
  const payload = { ...req.body };
  delete payload._id;
  delete payload.siteKey;

  if (req.user.role !== 'superadmin') {
    payload.ownerId = req.user.id;
  }

  const settings = await SiteSettings.findOneAndUpdate(
    { siteKey },
    payload,
    { new: true, upsert: true, runValidators: true }
  );
  res.json({ success: true, data: settings });
});

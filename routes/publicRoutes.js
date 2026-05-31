import express from 'express';
import { createCrudHandlers } from '../utils/crudFactory.js';
import Casino from '../models/Casino.js';
import Banner from '../models/Banner.js';
import Promotion from '../models/Promotion.js';
import GameList from '../models/GameList.js';
import Content from '../models/Content.js';
import CasinoAvailability from '../models/CasinoAvailability.js';
import GameTypeConfig from '../models/GameTypeConfig.js';
import Country from '../models/Country.js';
import NavItem from '../models/NavItem.js';
import BigWin from '../models/BigWin.js';
import PopularGame from '../models/PopularGame.js';
import SiteSettings from '../models/SiteSettings.js';
import { getHomepage } from '../controllers/homepageController.js';

const router = express.Router();
const published = { status: 'published' };

// ─── Casinos (explicit route — public, published-only, sensitive fields excluded) ───
const CASINO_EXCLUDE = { ownerId: 0, __v: 0, createdAt: 0, updatedAt: 0 };

router.get('/casinos', async (req, res) => {
  try {
    const { countryGroup, tier, network } = req.query;

    const filter = { ...published };
    if (countryGroup) filter.countryGroup = countryGroup;
    if (tier)         filter.tier         = tier;
    if (network)      filter.network      = network;

    const casinos = await Casino.find(filter, CASINO_EXCLUDE).sort({ sortOrder: 1, createdAt: -1 });
    res.json({ success: true, data: casinos });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

router.get('/casinos/:id', async (req, res) => {
  try {
    const casino = await Casino.findOne({ _id: req.params.id, ...published }, CASINO_EXCLUDE);
    if (!casino) return res.status(404).json({ success: false, message: 'Casino not found' });
    res.json({ success: true, data: casino });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// ─── All other public resources (generic loop, unchanged) ────────────────────
const publicResources = [
  { path: 'banners',        Model: Banner,              name: 'Banner',              filters: ['countryGroup', 'placement'] },
  { path: 'promotions',     Model: Promotion,           name: 'Promotion',           filters: ['countryGroup', 'casino'] },
  { path: 'games',          Model: GameList,            name: 'Game',                filters: ['countryGroup', 'gameType', 'featured'] },
  { path: 'content',        Model: Content,             name: 'Content',             filters: ['countryGroup', 'type', 'slug'] },
  { path: 'availability',   Model: CasinoAvailability,  name: 'Casino availability', filters: ['code'] },
  { path: 'game-types',     Model: GameTypeConfig,      name: 'Game type config',    filters: ['key'] },
  { path: 'countries',      Model: Country,             name: 'Country',             filters: ['code', 'status'] },
  { path: 'navigation',     Model: NavItem,             name: 'Navigation item',     filters: ['countryGroup', 'key'] },
  { path: 'big-wins',       Model: BigWin,              name: 'Big win',             filters: ['countryGroup'] },
  { path: 'popular-games',  Model: PopularGame,         name: 'Popular game',        filters: ['countryGroup'] },
];

router.get('/homepage', getHomepage);

for (const { path, Model, name, filters } of publicResources) {
  const handlers = createCrudHandlers(Model, {
    resourceName: name,
    filterable: filters,
    publishedFilter: published,
    defaultSort: { sortOrder: 1, createdAt: -1 },
  });

  router.get(`/${path}`, handlers.getAll);
  router.get(`/${path}/:id`, handlers.getById);
}

export default router;
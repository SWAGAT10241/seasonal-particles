/**
 * @fileoverview Auto-Update Seasonal Weather & Atmospheric Divider SVGs
 * Automatically inspects the current calendar date and updates:
 *   - assets/seasonal-weather.svg
 *   - assets/seasonal-divider.svg
 * so any external GitHub Profile README or site referencing them gets live seasonal themes.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { detectCurrentSeason } from '../src/SeasonalEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const seasonKey = detectCurrentSeason(new Date());

const SVG_MAP = {
  winter: {
    header: 'weather-winter.svg',
    divider: 'divider-winter.svg',
    label: 'Shishira / Deep Winter Frost (Snow Fall)',
  },
  spring: {
    header: 'weather-spring.svg',
    divider: 'divider-spring.svg',
    label: 'Vasanta / Spring Sakura (Petal Bloom)',
  },
  summer: {
    header: 'weather-summer.svg',
    divider: 'divider-summer.svg',
    label: 'Grishma / Summer Solstice (Solar Fireflies)',
  },
  rain: {
    header: 'weather-rain.svg',
    divider: 'divider-rain.svg',
    label: 'Varsha / Monsoon Rain (Water Drops)',
  },
  autumn: {
    header: 'weather-autumn.svg',
    divider: 'divider-autumn.svg',
    label: 'Sharad / Early Autumn (Golden Leaf Fall)',
  },
  prewinter: {
    header: 'weather-prewinter.svg',
    divider: 'divider-prewinter.svg',
    label: 'Hemanta / Pre-Winter Frost (Frosted Amber & Aurora)',
  },
};

const active = SVG_MAP[seasonKey] || SVG_MAP.winter;

const syncSvg = (sourceName, targetName) => {
  const sourcePath = path.join(rootDir, 'assets', sourceName);
  const targetPath = path.join(rootDir, 'assets', targetName);
  if (fs.existsSync(sourcePath)) {
    fs.writeFileSync(targetPath, fs.readFileSync(sourcePath, 'utf-8'), 'utf-8');
    console.log(`[Season Sync] "${sourceName}" -> "${targetName}" (${active.label})`);
  }
};

syncSvg(active.header, 'seasonal-weather.svg');
syncSvg(active.divider, 'seasonal-divider.svg');

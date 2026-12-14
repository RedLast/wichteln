import { writeFileSync } from 'node:fs';
import { renderGuestPage } from './renderGuestPage';
import { buildStandaloneGeneratorHtml } from '../src/utils/standaloneExport';
import { DEFAULT_GENERATOR_CONFIG } from '../src/utils/sheetBuilder';

writeFileSync('docs/index.html', renderGuestPage());
writeFileSync('public/generator.html', buildStandaloneGeneratorHtml(DEFAULT_GENERATOR_CONFIG));

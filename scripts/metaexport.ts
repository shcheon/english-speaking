import { CHANGELOG } from '../src/data/changelog';
import { INFO_DOCS } from '../src/data/info';
process.stdout.write(JSON.stringify({ CHANGELOG, INFO_DOCS }));

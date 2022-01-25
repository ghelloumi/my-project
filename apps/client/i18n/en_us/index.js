import { flatten } from 'flat';
import atoms from './atoms';
import molecules from './molecules';
import organisms from './organisms';
import pages from './pages';
import common from './common';

const Translations = {
	...common,
	...atoms,
	...molecules,
	...organisms,
	...pages
};

console.log(Translations);
export default flatten(Translations);

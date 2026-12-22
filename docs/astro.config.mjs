// @ts-check
// The shared max-models setup (@max-models/maxpages), adapted to an organisation site: served at
// the root of sapic-lpgp.github.io instead of under /<repo>/.
import { defineDocs } from '@max-models/maxpages';

export default defineDocs({
	owner: 'sapic-lpgp',
	repo: 'sapic-lpgp.github.io',
	branch: 'main',
	title: 'SAPIC',
	description: 'SAPIC is a 3D-PIC AMR code developed at the Laboratoire des Gaz et des Plasmas (LPGP).',
	nav: [
		{ label: 'Gallery', link: '/gallery/', description: 'Simulation snapshots and visualisations.' },
		{ label: 'Plasma physics', link: '/plasma-physics/', description: 'Magnetized plasmas and magnetron discharges.' },
		{ label: 'Numerics', link: '/numerics/', description: 'The particle-in-cell method and adaptive mesh refinement.' },
	],
	sidebar: [
		{ label: 'Home', link: '/' },
		{ label: 'Gallery', slug: 'gallery' },
		{ label: 'Plasma physics', slug: 'plasma-physics' },
		{ label: 'Numerics', slug: 'numerics' },
	],
	// the website has no releases or Python package
	release: false,
	crossref: false,
	astro: { base: '/' },
});

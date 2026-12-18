import { XMLtoJSON } from '../XMLtoJSON.js';

export function benchmark(before) {
	const cases = {
		'4,000 empty elements': '<svg>' + '<rect width="5" height="5"/>'.repeat(4000) + '</svg>',
		'4,000 indented text elements': '<r>' + '\n  <i>some text</i>'.repeat(4000) + '</r>',
		'16,000 internal spaces': '<r>left' + ' '.repeat(16000) + 'right</r>',
	};
	const variants = before ? [before, XMLtoJSON] : [XMLtoJSON];
	return Object.entries(cases).map(([name, xml]) => {
		if (before && JSON.stringify(before(xml)) !== JSON.stringify(XMLtoJSON(xml))) {
			throw new Error(`Output changed for ${name}`);
		}
		const samples = variants.map(() => []);
		for (let pass = 0; pass < 14; pass++) {
			for (let i = 0; i < variants.length; i++) {
				const index = (pass + i) % variants.length;
				const start = performance.now();
				variants[index](xml);
				if (pass >= 3) samples[index].push(performance.now() - start);
			}
		}
		const medians = samples.map(times => times.sort((a, b) => a - b)[5].toFixed(2));
		return `${name}: ${medians.join(' -> ')} ms (median)`;
	});
}

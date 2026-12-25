import { styleText } from "node:util";

async function main() {
	const day = 1;
	let rawData;
	await fetch(`https://adventofcode.com/2026/day/${day}/input`, {
		method: "GET",
		headers: {
			"content-type": "text/plain",
			cookie: process.env.cookie,
		},
	})
		.then((input) => input.text())
		.then((text) => (rawData = text.trimEnd()))
		.catch((error) => console.error(error));

	// --- Code
	console.log(styleText("orange", rawData));

	function part1() {}

	part1();

	function part2() {}

	part2();
}

main();

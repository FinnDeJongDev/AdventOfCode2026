import { styleText } from "node:util";

async function main() {
	const day = 2;
	let rawData;
	const response = await fetch(
		`https://adventofcode.com/2026/day/${day}/input`,
		{
			method: "GET",
			headers: {
				"content-type": "text/plain",
				cookie: process.env.cookie,
			},
		},
	)
		.then((input) => input.text())
		.then((text) => (rawData = text.trimEnd()))
		.catch((error) => console.error(error));

	// --- Code
	// console.log("Raw:",rawData);

	function part1(steps) {
		const dupData = new String(rawData);
		const stepArray = steps ?? dupData.split("");
		const repeatingPattern = "roygbv";

		const testSteps = ["o", "b", "b", "v", "b"];

		console.log(stepArray);

		let stepCount = 0;
		let lastUsedIndex = 0;
		// Verwissel dit met stepArray

		stepArray.forEach((step, index) => {
			let indexInRepeating = repeatingPattern.indexOf(step);
			let stepsToAdd = 0;

			if (indexInRepeating === lastUsedIndex) {
				stepsToAdd = repeatingPattern.length;
			}

			// Hier gaat het fout
			if (indexInRepeating < lastUsedIndex) {
				stepsToAdd = repeatingPattern.length - lastUsedIndex + indexInRepeating;
			}

			if (indexInRepeating > lastUsedIndex) {
				stepsToAdd = indexInRepeating - lastUsedIndex;
			}

			if (stepsToAdd === 0) {
				console.error(styleText("blue", "stepsToAdd can't be 0"));
			}

			stepCount = stepCount += stepsToAdd;
			lastUsedIndex = indexInRepeating;
		});

		console.log(styleText("red", "finalCount"), stepCount);
	}

	part1();

	function part2() {
		const dupData = new String(rawData);
		const optimalOrder = "rvbgyo";

		// Count all different waypoints
		const letterCount = {};
		dupData.split("").forEach((letter) => {
			const uniqueLetters = Object.keys(letterCount);

			if (uniqueLetters.includes(letter)) {
				letterCount[letter] += 1;
			} else {
				letterCount[letter] = 1;
			}
		});

		console.log(letterCount);

		// Group them together as as colour groups in string format
		const letterString = {};
		Object.keys(letterCount).forEach((key) => {
			// Dit zorgt voor een verkeerd antwoord. De reden is dat Array(3).join("A") "AA" geeft niet "AAA"
			// letterString[key] = Array(letterCount[key]).join(key);
			letterString[key] = key.repeat(letterCount[key]);
		});

		console.log(letterString);
		// Fit them together in optimal way
		let result = "";
		optimalOrder.split("").forEach((letter) => {
			console.log(letter);
			if (Object.keys(letterString).includes(letter)) {
				result = result + letterString[letter];
			}
		});

		console.log(result);
		// Calculate distance traveled
		part1(result.split(""));
	}

	part2();
}

main();

async function main() {
	let data;
	const response = await fetch("https://adventofcode.com/2026/day/1/input", {
		method: "GET",
		headers: {
			"content-type": "text/plain",
			cookie: process.env.cookie,
		},
	})
		.then((input) => input.text())
		.then((text) => (data = text.trimEnd()))
		.catch((error) => console.error(error));

	// --- Code

	function part1() {
		// turn string to list
		const numberList = data.split("\n");
		// console.log(numberList);

		// loop through list
		const numberCounts = {};
		numberList.forEach((number) => {
			// count each number
			const uniqueNumbers = Object.keys(numberCounts);

			if (uniqueNumbers.includes(number)) {
				numberCounts[number] += 1;
			} else {
				numberCounts[number] = 1;
			}
		});

		// sort on value size
		const toSort = [];
		Object.entries(numberCounts).forEach(([key, value]) => {
			toSort.push([key, value]);
		});

		toSort.sort((a, b) => {
			return a[1] - b[1];
		});

		toSort.reverse();
		// console.log(toSort);

		// Take largest 3
		const lastThree = [];
		Array.from({ length: 3 }).forEach(() => {
			lastThree.push(toSort[0]);
			toSort.shift();
		});

		// console.log(lastThree);

		// Multiply
		console.log(
			lastThree.reduce((total, incoming) => total * Number(incoming[0]), 1),
		);

		// Correct !!
	}

	part1();

	function part2() {
		// turn string to list
		const numberList = data.split("\n");
		// console.log(numberList);

		// loop through list
		const numberCounts = {};
		numberList.forEach((number) => {
			// count each number
			const uniqueNumbers = Object.keys(numberCounts);

			if (uniqueNumbers.includes(number)) {
				numberCounts[number] += 1;
			} else {
				numberCounts[number] = 1;
			}
		});

		// sort on value size
		const toSort = [];
		Object.entries(numberCounts).forEach(([key, value]) => {
			toSort.push([key, value]);
		});

		toSort.sort((a, b) => {
			return a[1] - b[1];
		});

		// console.log(toSort);

		// Take largest 3
		const lastThree = [];
		Array.from({ length: 3 }).forEach(() => {
			lastThree.push(toSort[0]);
			toSort.shift();
		});

		// console.log(lastThree);

		// Multiply
		console.log(
			lastThree.reduce((total, incoming) => total * Number(incoming[0]), 1),
		);

		// Correct !!
	}

	part2();
}

main();

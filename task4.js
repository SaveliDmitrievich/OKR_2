const stringsArray = [
	'яблоко',
	'груша',
	'слива',
	'апельсин',
	'банан',
	'киви',
	'манго',
	'арбуз',
]

const resultObject = stringsArray.reduce((acc, str) => {
	const length = str.length
	acc[length] = acc[length] || []
	acc[length].push(str)
	return acc
}, {})

console.log(resultObject)

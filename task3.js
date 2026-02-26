const human = {
	john: 30,
	sarah: 25,
	anna: 28,
	james: 35,
}
const task3 = obj => {
	const keys = Object.values(obj)
	const max = Math.max(...keys)
	console.log(Object.keys(obj).find(key => obj[key] === max))
}
task3(human)

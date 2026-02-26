const uniqueChars = []

document.addEventListener('keydown', event => {
	const key = event.key

	if (key.length === 1 && !uniqueChars.includes(key)) {
		uniqueChars.push(key)
		document.getElementById('output').textContent = uniqueChars.join(' ')
	}
})

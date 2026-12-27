let currentIndex = 0;

document.addEventListener('keydown', (e) => {
  if (e.altKey && e.key.toLowerCase() === 'i') {
    e.preventDefault();
    const inputs = Array.from(document.querySelectorAll(
      'input[type="text"], input[type="search"], input[type="email"], input[type="url"], input:not([type]), textarea, [contenteditable="true"]'
    )).filter(el => el.offsetParent !== null && !el.disabled);

    if (inputs.length > 0) {
      inputs[currentIndex % inputs.length].focus();
      currentIndex++;
    }
  }
});

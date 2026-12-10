
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        console.log('Navigation:', link.textContent);
    });
});

console.log('Victor Simon portfolio loaded successfully!');

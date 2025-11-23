
console.log("Page Loaded Successfully!");

document.querySelectorAll('.arrow-btn, .arrow-btn-light').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.style.transform = "scale(0.9)";
        setTimeout(() => btn.style.transform = "scale(1)", 150);
    });
});

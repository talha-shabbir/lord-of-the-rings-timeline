// Sticky nav — adds .scrolled class once user scrolls past 100px
const nav = document.querySelector('.main-nav');

window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 100);
});


// Logo canvas — strips the background from the logo image,
// leaving only dark pixels visible as white (for dark-bg display)
const logoImg = document.getElementById('logo-source');
const logoCanvas = document.getElementById('logo-canvas');

function processLogo() {
    logoCanvas.width = logoImg.naturalWidth;
    logoCanvas.height = logoImg.naturalHeight;

    const ctx = logoCanvas.getContext('2d');
    ctx.drawImage(logoImg, 0, 0);

    const imageData = ctx.getImageData(0, 0, logoCanvas.width, logoCanvas.height);
    const px = imageData.data;

    for (let i = 0; i < px.length; i += 4) {
        const darkness = 255 - Math.min(px[i], px[i + 1], px[i + 2]);
        px[i] = 255;  // R
        px[i + 1] = 255;  // G
        px[i + 2] = 255;  // B
        px[i + 3] = darkness; // use darkness as alpha
    }

    ctx.putImageData(imageData, 0, 0);
}

if (logoImg.complete) {
    processLogo();
} else {
    logoImg.addEventListener('load', processLogo);
}


// Smooth scroll for all internal anchor links (e.g. href="#fotr-section")
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        const target = document.querySelector(link.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
    });
});
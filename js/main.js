const nav = document.querySelector('.main-nav');

window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

const logoImg = document.getElementById("logo-source");
const logoCanvas = document.getElementById("logo-canvas");

function processLogo() {
    logoCanvas.width = logoImg.naturalWidth;
    logoCanvas.height = logoImg.naturalHeight;

    const ctx = logoCanvas.getContext("2d");

    ctx.drawImage(logoImg, 0, 0);

    const imageData = ctx.getImageData(0, 0, logoCanvas.width, logoCanvas.height);
    const pixels = imageData.data;

    for (let i = 0; i < pixels.length; i += 4) {
        let r = pixels[i];
        let g = pixels[i + 1];
        let b = pixels[i + 2];

        const minColor = Math.min(r, g, b);
        const darkness = 255 - minColor;

        pixels[i] = 255;
        pixels[i + 1] = 255;
        pixels[i + 2] = 255;
        
        pixels[i + 3] = darkness; 
    }

    ctx.putImageData(imageData, 0, 0);
}

if (logoImg.complete) {
    processLogo();
} else {
    logoImg.addEventListener("load", processLogo);
}
const scene = document.getElementById("scene");
const envelope = document.getElementById("envelope");
const paper = document.getElementById("paper");
const musicToggle = document.getElementById("musicToggle");
const music = document.getElementById("music");
const songs = ["assets/musica/bird.mp3", "assets/musica/love.mp3"];
const firstEvents = ["click", "touchend", "keydown"];
let current = 0;
let started = false;

envelope.addEventListener("click", () => {
    scene.classList.add("open");

    envelope.setAttribute("aria-expanded", "true");
    paper.setAttribute("aria-hidden", "false");
});

function playMusic() {
    music.play().catch(() => {});
}

function updateToggle() {
    const off = started && music.paused;
    musicToggle.textContent = off ? "▶" : "❚❚";
    musicToggle.setAttribute("aria-label", off ? "Reproducir la música" : "Pausar la música");
}

function startOnFirstTouch(event) {
    if (event.target !== musicToggle) playMusic();
}

musicToggle.addEventListener("click", () => {
    if (music.paused) playMusic();
    else music.pause();
});

music.addEventListener("play", updateToggle);
music.addEventListener("pause", updateToggle);

music.addEventListener("playing", () => {
    started = true;
    updateToggle();
    firstEvents.forEach((name) => document.removeEventListener(name, startOnFirstTouch));
}, { once: true });

music.addEventListener("ended", () => {
    current = (current + 1) % songs.length;
    music.src = songs[current];
    playMusic();
});

firstEvents.forEach((name) => document.addEventListener(name, startOnFirstTouch));
updateToggle();
playMusic();

const lily = document.getElementById("lirio");
const poems = [
    "How do I love thee? Let me count the ways. I love thee to the depth and breadth and height My soul can reach, when feeling out of sight For the ends of being and ideal grace. I love thee to the level of every day’s Most quiet need, by sun and candle-light. I love thee freely, as men strive for right; I love thee purely, as they turn from praise. I love thee with the passion put to use In my old griefs, and with my childhood’s faith. I love thee with a love I seemed to lose With my lost saints. I love thee with the breath, Smiles, tears, of all my life; and, if God choose, I shall but love thee better after death.",
    "If thou must love me, let it be for nought Except for love’s sake only. Do not say “I love her for her smile—her look—her way Of speaking gently,—for a trick of thought That falls in well with mine, and certes brought A sense of pleasant ease on such a day”— For these things in themselves, Belovèd, may Be changed, or change for thee,—and love, so wrought, May be unwrought so. Neither love me for Thine own dear pity’s wiping my cheeks dry,— A creature might forget to weep, who bore Thy comfort long, and lose thy love thereby! But love me for love’s sake, that evermore Thou may’st love on, through love’s eternity."
];
const book = poems.join(" ") + " ";

const shape = new Image();
shape.src = "data:image/png;base64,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";
let shapeData;

function insideLily(x, y) {
    const col = Math.floor(x);
    const row = Math.floor(y);
    if (col < 0 || row < 0 || col >= shapeData.width || row >= shapeData.height) return false;
    return shapeData.data[(row * shapeData.width + col) * 4 + 3] > 110;
}

const flower = document.createElement("div");
const petals = document.createElement("canvas");
const glint = document.createElement("canvas");

flower.className = "flor";
petals.className = "capa";
glint.className = "capa brillo";
flower.append(petals, glint);
lily.after(flower);

function drawLily() {
    const width = lily.clientWidth;
    const height = lily.clientHeight;
    if (!width || !height || !shapeData) return;

    const ratio = window.devicePixelRatio || 1;
    [lily, petals, glint].forEach((layer) => {
        layer.width = width * ratio;
        layer.height = height * ratio;
    });

    const ctx = lily.getContext("2d");
    const petalsCtx = petals.getContext("2d");
    const glintCtx = glint.getContext("2d");
    const size = Math.max(9, Math.min(13, width / 44));
    const line = size * 1.02;
    const scale = Math.min(width * .94 / shapeData.width, height * .8 / shapeData.height);
    const left = (width - shapeData.width * scale) / 2;
    const top = (height - shapeData.height * scale) / 2;
    const glyphs = [];
    let index = 0;

    ctx.font = `400 ${size}px "EB Garamond", Georgia, serif`;

    for (let y = line; y < height + line; y += line) {
        let x = 4;

        while (x < width - 4) {
            const char = book[index++ % book.length];
            const w = ctx.measureText(char).width;
            const inside = insideLily((x + w / 2 - left) / scale, (y - size * .3 - top) / scale);
            glyphs.push([char, x, y, inside]);
            x += w;
        }
    }

    [ctx, petalsCtx, glintCtx].forEach((layer) => layer.scale(ratio, ratio));

    glyphs.forEach(([char, x, y, inside]) => {
        if (inside) {
            petalsCtx.font = glintCtx.font = `700 ${size}px "EB Garamond", Georgia, serif`;
            petalsCtx.fillStyle = "#d0517f";
            glintCtx.fillStyle = "#ffc2d8";
            petalsCtx.fillText(char, x, y);
            glintCtx.fillText(char, x, y);
        } else {
            ctx.font = `400 ${size}px "EB Garamond", Georgia, serif`;
            ctx.fillStyle = "#c9607f30";
            ctx.fillText(char, x, y);
        }
    });
}

let redraw;

new ResizeObserver(() => {
    clearTimeout(redraw);
    redraw = setTimeout(drawLily, 150);
}).observe(lily);

shape.onload = () => {
    const buffer = document.createElement("canvas");
    buffer.width = shape.width;
    buffer.height = shape.height;

    const ctx = buffer.getContext("2d");
    ctx.drawImage(shape, 0, 0);
    shapeData = ctx.getImageData(0, 0, shape.width, shape.height);
    document.fonts.load('700 14px "EB Garamond"').finally(drawLily);
};

const content = document.getElementById("paperContent");
const bar = document.createElement("div");
let hideBar;

bar.className = "barra";
document.body.appendChild(bar);

function showBar() {
    const view = content.clientHeight;
    const total = content.scrollHeight;
    if (total <= view + 1) return;

    const margin = 14;
    const track = window.innerHeight - margin * 2;
    const size = Math.max(44, track * view / total);
    const offset = content.scrollTop / (total - view) * (track - size);

    bar.style.height = size + "px";
    bar.style.top = margin + offset + "px";
    bar.classList.add("visible");

    clearTimeout(hideBar);
    hideBar = setTimeout(() => bar.classList.remove("visible"), 2000);
}

content.addEventListener("scroll", showBar, { passive: true });
const stickers = [document.getElementById("gatito"), document.getElementById("gatitos"), document.getElementById("gatitos2")];

const stickerObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.intersectionRatio >= .5) entry.target.classList.add("visible");
        else if (entry.intersectionRatio === 0) entry.target.classList.remove("visible");
    });
}, { root: content, threshold: [0, .5] });

stickers.forEach((sticker) => stickerObserver.observe(sticker));

const photoObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.intersectionRatio >= .15) entry.target.classList.add("visible");
        else if (entry.intersectionRatio === 0) entry.target.classList.remove("visible");
    });
}, { root: content, threshold: [0, .15] });

document.querySelectorAll(".foto, .nota, .tarjeta").forEach((photo) => photoObserver.observe(photo));
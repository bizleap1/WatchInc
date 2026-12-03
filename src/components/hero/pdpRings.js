// Ring artwork for the product page left side (czard-style tachymeter rings).
// Plain SVG strings in a 1000x1000 box, centre (500,500). Used by PdpDialStage.jsx.
const INK = "#291C13";
const FONT = "var(--font-sans), Jost, -apple-system, sans-serif";

function polar(r, deg) {
    const a = ((deg - 90) * Math.PI) / 180;
    return [500 + r * Math.cos(a), 500 + r * Math.sin(a)];
}
const f = (n) => n.toFixed(1);

export function outerRingSVG() {
    let ticks = "";
    for (let i = 0; i < 240; i++) {
        const deg = i * 1.5;
        const major = i % 6 === 0;
        const len = major ? 32 : i % 3 === 0 ? 21 : 12;
        const [x1, y1] = polar(492, deg);
        const [x2, y2] = polar(492 - len, deg);
        ticks += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke-width="${major ? 3.2 : 1.6}"/>`;
    }
    return `<defs><linearGradient id="wiPdpOuterFade" x1="900" y1="760" x2="100" y2="240" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${INK}" stop-opacity="1"/><stop offset="1" stop-color="${INK}" stop-opacity="0.2"/></linearGradient></defs><g stroke="url(#wiPdpOuterFade)">${ticks}</g>`;
}

export function innerRingSVG() {
    let out = "";
    // Dash track down the left side (60 at the top → 120 at the bottom)
    for (let deg = -170; deg <= 8; deg += 4.5) {
        const long = Math.round(deg) % 9 === 0;
        const [x1, y1] = polar(300, deg);
        const [x2, y2] = polar(long ? 314 : 309, deg);
        out += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${INK}" stroke-width="${long ? 2.6 : 1.6}" opacity="0.8"/>`;
    }
    // 60 … 120 scale, written along the circle
    [[60, 12], [70, -39], [80, -76], [90, -105], [100, -129], [110, -148], [120, -165]].forEach(([n, deg], i) => {
        const [x, y] = polar(338, deg);
        out += `<text x="${f(x)}" y="${f(y)}" fill="${INK}" opacity="${0.95 - i * 0.07}" font-size="30" font-family="${FONT}" text-anchor="middle" dominant-baseline="middle" transform="rotate(${deg} ${f(x)} ${f(y)})">${n}</text>`;
    });
    // BASE and 1000 at the top
    let [x, y] = polar(338, -4);
    out += `<text x="${f(x)}" y="${f(y)}" fill="${INK}" font-size="19" letter-spacing="5" font-weight="500" font-family="${FONT}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-4 ${f(x)} ${f(y)})">BASE</text>`;
    [x, y] = polar(336, 30);
    out += `<text x="${f(x)}" y="${f(y)}" fill="${INK}" font-size="22" letter-spacing="2" font-family="${FONT}" text-anchor="middle" dominant-baseline="middle" transform="rotate(30 ${f(x)} ${f(y)})">1000</text>`;
    // Tachymeter spiral down the right side: tight at the top, opening up, fading towards the bottom
    const spiral = [[800, 48], [650, 52], [550, 55.5], [500, 59], [450, 62.5], [400, 66.5], [375, 70], [350, 73.5], [325, 77.5], [300, 82], [280, 87], [260, 92], [240, 98], [220, 105], [200, 113], [190, 119], [180, 126], [170, 133], [160, 141], [150, 149], [140, 157]];
    spiral.forEach(([n, deg], i) => {
        const op = Math.max(0.35, 1 - i * 0.03);
        const [ax, ay] = polar(300, deg);
        const [bx, by] = polar(318, deg);
        const [tx, ty] = polar(326, deg);
        out += `<line x1="${f(ax)}" y1="${f(ay)}" x2="${f(bx)}" y2="${f(by)}" stroke="${INK}" stroke-width="2.2" opacity="${op}"/>`;
        out += `<text x="${f(tx)}" y="${f(ty)}" fill="${INK}" opacity="${op}" font-size="18" font-family="${FONT}" text-anchor="start" dominant-baseline="middle" transform="rotate(${deg - 90} ${f(tx)} ${f(ty)})">${n}</text>`;
    });
    return out;
}
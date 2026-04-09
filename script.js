const stage = document.querySelector(".stage");
const logo = document.getElementById("logo");

const BACKGROUND_COLORS = ["#5bcffa", "#f5abb9", "#ffffff"];

let x = 10;
let y = 10;
let vx = 0.3;
let vy = 0.3;
let rafId = null;
let stageWidth = 0;
let stageHeight = 0;
let logoWidth = 0;
let logoHeight = 0;
let currentColorIndex = Math.floor(Math.random() * BACKGROUND_COLORS.length);

function applyBackgroundColor() {
	document.documentElement.style.setProperty(
		"--bg-color",
		BACKGROUND_COLORS[currentColorIndex],
	);
}

function pickNextColorIndex() {
	let nextColorIndex = currentColorIndex;

	while (nextColorIndex === currentColorIndex) {
		nextColorIndex = Math.floor(Math.random() * BACKGROUND_COLORS.length);
	}

	return nextColorIndex;
}

function measure() {
	stageWidth = stage.clientWidth;
	stageHeight = stage.clientHeight;
	logoWidth = logo.clientWidth;
	logoHeight = logo.clientHeight;
}

function draw() {
	measure();

	x += vx;
	y += vy;

	let px = (x / 100) * Math.min(stageWidth, stageHeight);
	let py = (y / 100) * Math.min(stageWidth, stageHeight);
	let bounced = false;

	if (px <= 0 || px + logoWidth >= stageWidth) {
		vx *= -1;
		px = Math.max(0, Math.min(px, stageWidth - logoWidth));
		bounced = true;
	}

	if (py <= 0 || py + logoHeight >= stageHeight) {
		vy *= -1;
		py = Math.max(0, Math.min(py, stageHeight - logoHeight));
		bounced = true;
	}

	if (bounced) {
		currentColorIndex = pickNextColorIndex();
		applyBackgroundColor();
	}

	logo.style.transform = `translate(${px}px, ${py}px)`;
	rafId = requestAnimationFrame(draw);
}

window.addEventListener("resize", measure);

logo.addEventListener("load", () => {
	measure();
	applyBackgroundColor();

	if (!rafId) {
		draw();
	}
});

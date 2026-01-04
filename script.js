const upload = document.getElementById("upload");
const image = document.getElementById("image");

const blur = document.getElementById("blur");
const brightness = document.getElementById("brightness");
const saturation = document.getElementById("saturation");
const shadow = document.getElementById("shadow");

const rotateBtn = document.getElementById("rotate");
const flipHBtn = document.getElementById("flipH");
const flipVBtn = document.getElementById("flipV");
const cropBtn = document.getElementById("crop");
const resetBtn = document.getElementById("reset");
const downloadBtn = document.getElementById("download");

let rotation = 0;
let flipH = 1;
let flipV = 1;

// Upload Image
upload.addEventListener("change", () => {
    const file = upload.files[0];
    const reader = new FileReader();

    reader.onload = () => {
        image.src = reader.result;
    };

    reader.readAsDataURL(file);
});

// Apply Filters
function applyFilters() {
    image.style.filter = `
        blur(${blur.value}px)
        brightness(${brightness.value}%)
        saturate(${saturation.value}%)
    `;

    image.style.boxShadow = `0 0 ${shadow.value}px black`;
    image.style.transform = `rotate(${rotation}deg) scale(${flipH}, ${flipV})`;
}

blur.addEventListener("input", applyFilters);
brightness.addEventListener("input", applyFilters);
saturation.addEventListener("input", applyFilters);
shadow.addEventListener("input", applyFilters);

// Rotate
rotateBtn.addEventListener("click", () => {
    rotation += 90;
    applyFilters();
});

// Flip Horizontal
flipHBtn.addEventListener("click", () => {
    flipH *= -1;
    applyFilters();
});

// Flip Vertical
flipVBtn.addEventListener("click", () => {
    flipV *= -1;
    applyFilters();
});

// Crop (simple center square)
cropBtn.addEventListener("click", () => {
    image.style.width = "200px";
    image.style.height = "200px";
    image.style.objectFit = "cover";
});

// Reset
resetBtn.addEventListener("click", () => {
    blur.value = 0;
    brightness.value = 100;
    saturation.value = 100;
    shadow.value = 0;
    rotation = 0;
    flipH = 1;
    flipV = 1;

    image.style.width = "100%";
    image.style.height = "auto";

    applyFilters();
});

// Download Image
downloadBtn.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;

    ctx.filter = `
        blur(${blur.value}px)
        brightness(${brightness.value}%)
        saturate(${saturation.value}%)
    `;

    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rotation * Math.PI / 180);
    ctx.scale(flipH, flipV);

    ctx.drawImage(
        image,
        -canvas.width / 2,
        -canvas.height / 2,
        canvas.width,
        canvas.height
    );

    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = canvas.toDataURL();
    link.click();
});

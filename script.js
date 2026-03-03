'use strict';

function getElm(selector) {
  return document.querySelector(selector);
}

const canvas = getElm("#canvas");
const context = canvas.getContext("2d");

let [cWidth, cHeight] = [canvas.width, canvas.height];

function clearCanvas() {
  context.clearRect(0, 0, cWidth, cHeight);
}

const image = new Image();

function drawImage() {
  const scale = rangeImageSize.value;

  const [w, h] = [image.width * scale, image.height * scale];
  const [x, y] = [(cWidth - w) / 2, (cHeight - h) / 2];

  context.drawImage(image, x, y, w, h);
}

const inputLineColor = getElm("#inputLineColor");
const inputLineWidth = getElm("#inputLineWidth");
const rangeLineOpacity = getElm("#rangeLineOpacity");
const inputLineAngle = getElm("#inputLineAngle");
const inputLineX = getElm("#inputLineX");
const inputLineY = getElm("#inputLineY");

function changeLineColor() {
  const opHex = Math.round(rangeLineOpacity.value * 255).toString(16).padStart(2, "0");
  context.strokeStyle = inputLineColor.value + opHex;
}

inputLineColor.addEventListener("change", () => {
  changeLineColor();
  updateCanvas();
});

rangeLineOpacity.addEventListener("change", () => {
  changeLineColor();
  updateCanvas();
});

changeLineColor();

function changeLineWidth() {
  context.lineWidth = inputLineWidth.value;
}

inputLineWidth.addEventListener("change", () => {
  changeLineWidth();
  updateCanvas();
});

changeLineWidth();

inputLineAngle.addEventListener("change", updateCanvas);
inputLineX.addEventListener("change", updateCanvas);
inputLineY.addEventListener("change", updateCanvas);

const lineLength = 10000;

function drawLines() {
  const centerX = parseFloat(inputLineX.value);
  const centerY = cHeight - parseFloat(inputLineY.value);

  context.beginPath();
  context.moveTo(0, centerY);
  context.lineTo(cWidth, centerY);
  context.closePath();
  context.stroke();

  const angle = parseFloat(inputLineAngle.value);
  const dx = Math.cos(angle) * lineLength;
  const dy = Math.sin(angle) * lineLength;

  context.beginPath();
  context.moveTo(centerX + dx, centerY + dy);
  context.lineTo(centerX - dx, centerY - dy);
  context.closePath();
  context.stroke();

  context.beginPath();
  context.moveTo(centerX + dx, centerY - dy);
  context.lineTo(centerX - dx, centerY + dy);
  context.closePath();
  context.stroke();
}

function updateCanvas() {
  clearCanvas();
  if (image) drawImage();
  drawLines();
}

const inputImage = getElm("#inputImage");
const rangeImageSize = getElm("#rangeImageSize");

inputImage.addEventListener("input", () => {
  const file = inputImage.files[0];

  if (!file) return;

  const reader = new FileReader();
  reader.readAsDataURL(file);

  reader.onload = () => {
    image.src = reader.result;

    image.onload = () => updateCanvas();
  }
});

rangeImageSize.addEventListener("change", () => {
  if (!image) return;

  updateCanvas();
});

updateCanvas();

canvas.addEventListener("click", e => {
  const rect = canvas.getBoundingClientRect();
  const ratio = cWidth / canvas.clientWidth;

  inputLineX.value = (e.clientX - rect.left) * ratio;
  inputLineY.value = cHeight - (e.clientY - rect.top) * ratio;

  updateCanvas();
});

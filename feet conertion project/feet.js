const convertionIpt = document.getElementById("convertion-ipt");
const convertionBtn = document.getElementById("convertion-btn");

const lengthCvt = document.getElementById("length-cvt");
const volumeCvt = document.getElementById("volume-cvt");
const massCvt = document.getElementById("mass-cvt");

convertionBtn.addEventListener("click", () => {
  const value = Number(convertionIpt.value);

  if (convertionIpt.value.trim() === "" || !Number.isFinite(value)) {
    return;
  }
//1
  const feet = value * 3.28084;
  const meters = value / 3.28084;

  lengthCvt.textContent =
    `${value} Meters = ${feet.toFixed(3)} Feet | ` +
    `${value} Feet = ${meters.toFixed(3)} Meters`;

//2
  const gallons = value * 0.264172;
  const liters = value / 0.264172;

  volumeCvt.textContent =
    `${value} Liters = ${gallons.toFixed(3)} Gallons | ` +
    `${value} Gallons = ${liters.toFixed(3)} Liters`;

//3
  const pounds = value * 2.20462;
  const kilos = value / 2.20462;

  massCvt.textContent =
    `${value} Kilos = ${pounds.toFixed(3)} Pounds | ` +
    `${value} Pounds = ${kilos.toFixed(3)} Kilos`;
});
const fToC = (f) => (f - 32) * 5 / 9;
const cToF = (c) => (c * 9 / 5) + 32;

const tempsF = [32, 70, 80, 72, 68, 75, 82, 65, 77, 78, 73, 79, 71, 74, 76];
const tempsC = [25, 18, 15, 28, 20, 23, 30, 22, 26, 24, 21, 27, 19, 17, 29];

const DAYS = tempsF.length + tempsC.length; // 30

const sumFfromF = tempsF.reduce((a, b) => a + b, 0);
const sumFfromC = tempsC.map(cToF).reduce((a, b) => a + b, 0);
const tot_temperature_in_fahrenheit = sumFfromF + sumFfromC;

const sumCfromC = tempsC.reduce((a, b) => a + b, 0);
const sumCfromF = tempsF.map(fToC).reduce((a, b) => a + b, 0);
const tot_temperature_in_celsius = sumCfromC + sumCfromF;

const avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / DAYS;
const avg_temperature_in_celsius = tot_temperature_in_celsius / DAYS;

module.exports = {
  tot_temperature_in_fahrenheit,
  tot_temperature_in_celsius,
  avg_temperature_in_fahrenheit,
  avg_temperature_in_celsius,
};
module.exports = {
  tot_temperature_in_fahrenheit,
  tot_temperature_in_celsius,
  avg_temperature_in_fahrenheit,
  avg_temperature_in_celsius,
};

if (require.main === module) {
  console.log(`Total in F: ${tot_temperature_in_fahrenheit}°F`);
  console.log(`Total in C: ${tot_temperature_in_celsius}°C`);
  console.log(`Average in F: ${avg_temperature_in_fahrenheit}°F`);
  console.log(`Average in C: ${avg_temperature_in_celsius}°C`);
}
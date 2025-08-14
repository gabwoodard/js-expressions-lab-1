const temps = [32, "F", 25, "C", 70, "F", 18, "C", 80, "F", 15, "C", 
               72, "F", 28, "C", 68, "F", 20, "C", 75, "F", 23, "C",
               82, "F", 30, "C", 65, "F", 22, "C", 77, "F", 26, "C",
               78, "F", 24, "C", 73, "F", 21, "C", 79, "F", 27, "C",
               71, "F", 19, "C", 74, "F", 17, "C", 76, "F", 29, "C"];

const fToC = f => (f - 32) * 5 / 9;
const cToF = c => (c * 9 / 5) + 32;

let tot_temperature_in_fahrenheit = 0;
let tot_temperature_in_celsius = 0;

for (let i = 0; i < temps.length; i += 2) {
  let value = temps[i];
  let unit = temps[i + 1];

  if (unit === "F") {
    tot_temperature_in_fahrenheit += value;
    tot_temperature_in_celsius += fToC(value);
  } else {
    tot_temperature_in_celsius += value;
    tot_temperature_in_fahrenheit += cToF(value);
  }
}

let count = temps.length / 2;

let avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / count;
let avg_temperature_in_celsius = tot_temperature_in_celsius / count;

console.log(`Total in F: ${tot_temperature_in_fahrenheit.toFixed(2)}°F`);
console.log(`Total in C: ${tot_temperature_in_celsius.toFixed(2)}°C`);
console.log(`Average in F: ${avg_temperature_in_fahrenheit.toFixed(2)}°F`);
console.log(`Average in C: ${avg_temperature_in_celsius.toFixed(2)}°C`);
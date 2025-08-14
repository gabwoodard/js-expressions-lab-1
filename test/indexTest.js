require('./helpers.js');


describe('index.js', function () {
    // Temperature Data
    const celsiusTemps = [25, 18, 15, 28, 20, 23, 30, 22, 24, 21, 27, 19, 26, 17, 29];
    const fahrenheitTemps = [32, 70, 80, 72, 68, 75, 82, 65, 77, 78, 73, 79, 71, 74, 76];

    // Data Conversions
    const celsiusTempsToFahrenheit = celsiusTemps.map(temp => ((temp * 9 / 5) + 32));
    const fahrenheitTempsToCelsius = fahrenheitTemps.map(temp => ((temp - 32) * 5 / 9));

    // Data in full list
    const allTempsInFahrenheit = fahrenheitTemps.concat(celsiusTempsToFahrenheit)
    const allTempsInCelsius = celsiusTemps.concat(fahrenheitTempsToCelsius)

    // Calculate the total temperatures
    const temperature_in_fahrenheit = allTempsInFahrenheit.reduce((sum, temp) => sum + temp, 0);
    const temperature_in_celsius = allTempsInCelsius.reduce((sum, temp) => sum + temp, 0);
    
    // Calculate mean of temperatures
    const meanCelsius = temperature_in_celsius / allTempsInCelsius.length;
    const meanFahrenheit = temperature_in_fahrenheit / allTempsInFahrenheit.length;

    describe('tot_temperature_in_fahrenheit', function () {
        it('is a floating number', function () {
            float_check = tot_temperature_in_fahrenheit % 1 !== 0;
            
            expect(tot_temperature_in_fahrenheit).to.be.a('number');
            expect(float_check).to.be.true;
        });

        it('is accurate with a tolerance of 0.2 degrees', function () {
            expect(tot_temperature_in_fahrenheit).to.be.closeTo(temperature_in_fahrenheit, 0.2)
        });
    });

    describe('tot_temperature_in_celsius', function () {
        it('is a floating number', function () {
            float_check = tot_temperature_in_celsius % 1 !== 0;
            
            expect(tot_temperature_in_celsius).to.be.a('number');
            expect(float_check).to.be.true;
        });

        it('is accurate with a tolerance of 0.2 degrees', function () {
            expect(tot_temperature_in_celsius).to.be.closeTo(temperature_in_celsius, 0.2)
        });
    });

    describe('avg_temperature_in_fahrenheit', function () {
        it('is a floating number', function () {
            float_check = meanFahrenheit % 1 !== 0;
            
            expect(avg_temperature_in_fahrenheit).to.be.a('number');
            expect(float_check).to.be.true;
        });

        it('is accurate with a tolerance of 0.2 degrees', function () {
            expect(avg_temperature_in_fahrenheit).to.be.closeTo(meanFahrenheit, 0.2)
        });
    });

    describe('avg_temperature_in_celsius', function () {
        it('is a floating number', function () {
            float_check = avg_temperature_in_celsius % 1 !== 0;
            
            expect(avg_temperature_in_celsius).to.be.a('number');
            expect(float_check).to.be.true;
        });

        it('is accurate with a tolerance of 0.2 degrees', function () {
            expect(avg_temperature_in_celsius).to.be.closeTo(meanCelsius, 0.2)
        });
    });

});

const temperatures = [
  { value: 32, unit: "F" },
  { value: 25, unit: "C" },
  { value: 70, unit: "F" },
  { value: 18, unit: "C" },
  { value: 80, unit: "F" },
  { value: 15, unit: "C" },
  { value: 72, unit: "F" },
  { value: 28, unit: "C" },
  { value: 68, unit: "F" },
  { value: 20, unit: "C" },
  { value: 75, unit: "F" },
  { value: 23, unit: "C" },
  { value: 82, unit: "F" },
  { value: 30, unit: "C" },
  { value: 65, unit: "F" },
  { value: 22, unit: "C" },
  { value: 77, unit: "F" },
  { value: 26, unit: "C" },
  { value: 78, unit: "F" },
  { value: 24, unit: "C" },
  { value: 73, unit: "F" },
  { value: 21, unit: "C" },
  { value: 79, unit: "F" },
  { value: 27, unit: "C" },
  { value: 71, unit: "F" },
  { value: 19, unit: "C" },
  { value: 74, unit: "F" },
  { value: 17, unit: "C" },
  { value: 76, unit: "F" },
  { value: 29, unit: "C" },
];
function cToF(celsius) {
    return (celsius * 9/5) + 32;
}

function fToC(fahrenheit) {
    return (fahrenheit - 32) * 5/9;
}
let tot_temperature_in_fahrenheit = 0;
let tot_temperature_in_celsius = 0;

temperatures.forEach(({ value, unit }) => {
  if (unit === "F") {
    tot_temperature_in_fahrenheit += value;
    tot_temperature_in_celsius += fToC(value);
  } else if (unit === "C") {
    tot_temperature_in_celsius += value;
    tot_temperature_in_fahrenheit += cToF(value);
  }
});
const numberOfTemps = temperatures.length;

const avg_temperature_in_fahrenheit = tot_temperature_in_fahrenheit / numberOfTemps;
const avg_temperature_in_celsius = tot_temperature_in_celsius / numberOfTemps;

console.log(`Total Temperature in Fahrenheit: ${tot_temperature_in_fahrenheit.toFixed(2)}°F`);
console.log(`Total Temperature in Celsius: ${tot_temperature_in_celsius.toFixed(2)}°C`);
console.log(`Average Temperature in Fahrenheit: ${avg_temperature_in_fahrenheit.toFixed(2)}°F`);
console.log(`Average Temperature in Celsius: ${avg_temperature_in_celsius.toFixed(2)}°C`);


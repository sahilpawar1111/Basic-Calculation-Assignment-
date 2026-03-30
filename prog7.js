function celsiusToFahrenheit(celsius) {
  return (celsius * 9/5) + 32;
}


let celsius = 34;
let fahrenheit = celsiusToFahrenheit(celsius);
console.log(`${celsius}°C = ${fahrenheit}°F`);
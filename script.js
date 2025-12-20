//1  celsius to fahrenheit
function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}
console.log(celsiusToFahrenheit(45));

//2 fahrenheit to celsius
function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}
console.log(fahrenheitToCelsius(45));

//3 feet to inches
function feetToInches(feet) {
  return feet * 12;
}
console.log(feetToInches(45));

//4 inches to feet
function inchesToFeet(inches) {
  return inches / 12;
}
console.log(inchesToFeet(45));

//5 Area of Rectangle
function areaOfRectangle(length, width) {
  return length * width;
}
console.log(areaOfRectangle(12, 10));

//6 perimeter of rectangle
function perimeterOfRectangle(length, width) {
  return 2 * (length + width);
}
console.log(perimeterOfRectangle(5, 2));

// 7 Area of Square
function areaSquare(side) {
  return side * side;
}
console.log(areaSquare(12));

//8 perimeter of Square
function perimeterOfSquare(side) {
  return side * side;
}
console.log(perimeterOfSquare(4));

// 9 area of Circle
function areaOfCircle(radius) {
  return 3.14 * radius * radius;
}
console.log(areaOfCircle(8));

//10 circumference of Circle
function circumferenceOfCircle(radius) {
  return 2 * 3.14 * radius;
}
console.log(circumferenceOfCircle(4));

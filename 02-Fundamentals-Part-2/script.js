"use strict";

//functions

function describeCountry(country, population, capitalCity) {
  return `${country} has ${population} million people and its capital city is ${capitalCity}`;
}

const country1 = describeCountry("Egypt", 100, "Cairo");
const country2 = describeCountry("Japan", 600, "Tokyo");
const country3 = describeCountry("America", 10, "Washington");

console.log(country1);
console.log(country2);
console.log(country3);

//Function Declarations vs. Expressions

function percentageOfWorld1(population) {
  return (population / 7900) * 100;
}

const percentageOfWorld2 = function (population) {
  return (population / 7900) * 100;
};

const percentage1 = percentageOfWorld1(1441);
const percentage2 = percentageOfWorld1(1300);
const percentage3 = percentageOfWorld1(500);

console.log(percentage1);
console.log(percentage2);
console.log(percentage3);

//Arrow Functions

const percentageOfWorld3 = (population) => (population / 7900) * 100;

//Functions Calling Other Functions

function describePopulation(country, population) {
  const percentage = percentageOfWorld1(population);
  return `${country} has ${population} million people which is about ${percentage}% of the world`;
}

//Introduction to Arrays

const populations = [10, 1441, 332, 83];

console.log(populations.length === 4);

const percentages = [
  percentageOfWorld1(populations[0]),
  percentageOfWorld1(populations[1]),
  percentageOfWorld1(populations[2]),
  percentageOfWorld1(populations[3]),
];

console.log(percentages);

//Basic Array Operations (Methods)

const neighbours = ["Saudi Arabia", "Sudan", "Tunisia"];
neighbours.push("Utopia");
neighbours.pop();
if (!neighbours.includes("Germany")) {
  console.log("Probably not a central european country :D");
}
const index = neighbours.indexOf("Tunisia");
neighbours[index] = "Republic of Tunisia";

console.log(neighbours);

//Introduction to Objects

const myCountry = {
  country: "Egypt",
  capital: "Cairo",
  language: "Egyptian",
  population: 100,
  neighbours: ["Saudi Arabia", "Sudan", "Tunisia"],
  describe: function () {
    console.log(
      `${this.country} has ${this.population} million ${this.language}-speaking people, ${this.neighbours.length} neighbouring countries and a capital called ${this.capital}`
    );
  },
  checkIsland: function () {
    this.isIsland = this.neighbours.length === 0 ? true : false;
    return this.isIsland;
  },
};

//Dot vs. Bracket Notation

console.log(
  `${myCountry.country} has ${myCountry.population} million ${myCountry.language}-speaking people, ${myCountry.neighbours.length} neighbouring countries and a capital called ${myCountry.capital}`
);

myCountry.population += 2;
console.log(myCountry.population);

myCountry["population"] -= 2;
console.log(myCountry.population);

//object methods

myCountry.describe();

console.log(myCountry.checkIsland());

//for loop

for (let voter = 1; voter <= 50; voter++) {
  console.log(`Voter number ${voter} is currently voting`);
}

//Looping Arrays, Breaking and Continuing

const percentages2 = [];

for (let i = 0; i < populations.length; i++) {
  percentages2.push(percentageOfWorld1(populations[i]));
}
console.log(percentages2);

// Looping Backwards and Loops in Loops

const listOfNeighbors = [
  ["Canada", "Mexico"],
  ["Spain"],
  ["Norway", "Sweden", "Russia"],
];

for (let i = 0; i < listOfNeighbors.length; i++) {
  for (let j = 0; j < listOfNeighbors[i].length; j++) {
    console.log(`Neighbour: ${listOfNeighbors[i][j]}`);
  }
}

//The while loop

const percentages3 = [];

let i = 0;
while (i < populations.length) {
  percentages3.push(percentageOfWorld1(populations[i]));
  i++;
}

console.log(percentages3);

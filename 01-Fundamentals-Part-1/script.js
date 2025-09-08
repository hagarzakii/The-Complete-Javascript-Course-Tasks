//Values & Variables

const country = "Egypt";
const continent = "Africa";
let population = 112000000;

console.log(country, continent, population);

//Data Types

const isIsland = false;
let language = "arabic";

console.log(typeof country);
console.log(typeof population);
console.log(typeof isIsland);
console.log(typeof language);

//Let , const and var

language = "Portugesese";

//Basic Operators

const halfPopulation = population / 2;
population++;
console.log(population);
const finlandPopulation = 6000000;
let result = population > finlandPopulation;
console.log(result);
const averagePop = 33000000;
console.log(population < averagePop);
const description =
  country +
  " is in " +
  continent +
  " , and its " +
  population +
  " people speak " +
  language;
console.log(description);

//Strings and Template Literals

const newDescription = `${country} is in ${continent}, and its ${population} people speak ${language}`;
console.log(newDescription);

//Taking Decisions: if / else Statements

if (population > 33) {
  console.log(`${country}'s population is above average`);
} else {
  console.log(
    `${country}'s population is ${
      averagePop - population
    } million below average`
  );
}

//Type Conversion and Coercion

console.log("9" - "5"); //4
console.log("19" - "13" + "17"); // '617'
console.log("19" - "13" + 17); // 23
console.log("123" < 57); // false
console.log(5 + 6 + "4" + 9 - 4 - 2); //1143

//Equality Operators: == vs. ===

const numNeighbours = Number(
  prompt("How many neighbour countries does your country have?")
);

if (numNeighbours == 1) {
  console.log("Only 1 border");
} else if (numNeighbours > 1) {
  console.log("More than 1 border");
} else {
  console.log("No borders");
}

//Logical Operators

if (language === "English" && population < 50 && !isIsland) {
  console.log("You should live in ${country} :)");
} else {
  console.log("${country} does not meet your criteria :(");
}

// switch statement

switch (language) {
  case "chinese":
  case "mandarin":
    console.log("MOST number of native speakers!");
    break;
  case "spanish":
    console.log("2nd place in number of native speakers");
    break;
  case "english":
    console.log("3rd place");
    break;
  case "hindi":
    console.log("Number 4");
    break;
  case "arabic":
    console.log("5th most spoken language");
    break;
  default:
    console.log("Great language too :D");
}

//Ternary operator

console.log(
  `Portugal's population is ${population > 33 ? "above" : "below"} average`
);

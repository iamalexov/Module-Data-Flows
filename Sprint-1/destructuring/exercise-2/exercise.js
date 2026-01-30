let hogwarts = [
  {
    firstName: "Harry",
    lastName: "Potter",
    house: "Gryffindor",
    pet: "Owl",
    occupation: "Student",
  },
  {
    firstName: "Ron",
    lastName: "Weasley",
    house: "Gryffindor",
    pet: "Scabbers",
    occupation: "Student",
  },
  {
    firstName: "Hermione",
    lastName: "Granger",
    house: "Gryffindor",
    pet: "Cat",
    occupation: "Student",
  },
  {
    firstName: "Draco",
    lastName: "Malfoy",
    house: "Slytherin",
    pet: null,
    occupation: "Student",
  },
  {
    firstName: "Cedric",
    lastName: "Diggory",
    house: "HufflePuff",
    pet: null,
    occupation: "Student",
  },
  {
    firstName: "Severus",
    lastName: "Snape",
    house: "Slytherin",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Filius",
    lastName: "Flitwick",
    house: "Ravenclaw",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Pomona",
    lastName: "Sprout",
    house: "Hufflepuff",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Minerva",
    lastName: "McGonagall",
    house: "Gryffindor",
    pet: null,
    occupation: "Teacher",
  },
  {
    firstName: "Albus",
    lastName: "Dumbledore",
    house: "Gryffindor",
    pet: "Phoenix",
    occupation: "Teacher",
  },
];

const gryffindorHouse =[];
const petsCard = [];



function ceatePetsCard(person) {
  return(
    `${person.firstName} has ${person.pet}.`
  );
}

function createGriffyndorCard(person) {
  return(
    `${person.firstName} from ${person.house}.`
  );
}


for (const person of hogwarts) {
  if (person.pet !== null)
     
  petsCard.push(ceatePetsCard(person));

   if (person.house === "Gryffindor")
    gryffindorHouse.push(createGriffyndorCard(person))
  }
console.log(petsCard);
console.log(gryffindorHouse);



/* const createPetsCard = ({firstName, lastName, pet, }) => {
    querySelector("h3").textContent = pet;

}


function createChildElement(parentElement, tagName, textContent) {
  const element = document.createElement(tagName);
  element.textContent = textContent;
  parentElement.append(element);
  return element;
}

const createGryffindorCard = ({firstName, lastName, house}) => {
    document.querySelector("h3").textContent = house;

}


const gryffindorHouse =[];
const petsCard = [];

for (const person of hogwarts) {
  if (person.pet !== null)
     
  petsCard.push(createPetsCard(person));

   if (person.house !== "Gryffindor")
    gryffindorHouse.push(createGryffindorCard(person))



}

document.body.append(...petsCard);
document.body.append(...gryffindorHouse); */



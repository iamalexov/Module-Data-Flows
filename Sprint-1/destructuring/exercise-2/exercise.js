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

/* 
const gryffindorHouse =[];
const petsCard = []; */

/* for (const person of hogwarts) {
  if (person.pet !== null)
     
  petsCard.push(ceatePetsCard(person));

   if (person.house === "Gryffindor")
    gryffindorHouse.push(createGriffyndorCard(person))
  } */

  const petsCard = hogwarts.filter(person => person.pet !== null)
  .map(person => createGriffyndorCard(person));


   const gryffindorHouse = hogwarts.filter(person => person.house === "Gryffindor")
  .map(person => ceatePetsCard(person));


console.log(petsCard);
console.log(gryffindorHouse);






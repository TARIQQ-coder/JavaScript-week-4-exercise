// Object 1
let car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022
};

// Object 2
let book = {
  title: "The Great Gatsby",
  author: "F. Scott Fitzgerald",
  pages: 180
};

// Object 3
let student = {
  name: "Alice",
  age: 20,
  course: "Computer Science"
};

console.log(car);
console.log(book);
console.log(student);


// Parent Class
class Human {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  speak() {
    console.log(`${this.name} says: Hello!`);
  }

  walk() {
    console.log(`${this.name} is walking.`);
  }
}

// Child Class (Man extends Human)
class Man extends Human {
  constructor(name, age, occupation) {
    super(name, age); // Call the parent constructor
    this.occupation = occupation;
  }

  work() {
    console.log(`${this.name} is working as a ${this.occupation}.`);
  }
}

// Create an instance of Man
let john = new Man("John", 30, "Engineer");

// Using inherited methods from Human
john.speak(); // From Human
john.walk();  // From Human

// Using method from Man
john.work();  

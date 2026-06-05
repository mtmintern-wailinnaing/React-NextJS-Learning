class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    greet() {
        console.log(`Hello, My name is ${this.name} and my age is ${this.age} `)
    }
}

const person = new Person("Mg Mg", 34)
person.greet()

import { addPurList, name } from "./add.js";
console.log(addPurList(5, 10))
console.log(name)



const dogName = "Aung Net"
const dog = {
    dogName,
    bark() {
        console.log(`${dogName} is barking...whoo..whoo...whooo`)
    }
}
console.log(dog.dogName)


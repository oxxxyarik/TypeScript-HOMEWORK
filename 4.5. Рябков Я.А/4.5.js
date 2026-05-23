"use strict";
class User {
    static userName;
    surname;
    age;
    constructor(userName, surname, age) {
        User.userName = userName;
        this.surname = surname;
        this.age = age;
    }
    setAge(age) {
        this.age = age;
    }
    getAge() {
        return this.age;
    }
}
const person = new User("JohnDoe", "Smith", 30);
// console.log(person.userName); // ОШИБКА: userName статическое, нужно User.userName
// console.log(person.surname);  // ОШИБКА: свойство приватное
// console.log(person.age);      // ОШИБКА: свойство защищенное
console.log(User.userName); // РАБОТАЕТ: "JohnDoe"
console.log(person.getAge()); // РАБОТАЕТ: 30

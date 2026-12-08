


class User{
    constructor(name,age){
        this.name = name
        this.age = age
    }
    getName(){
        return this.name
    }
}
let user = new User('Иван', 25)
console.log(user.getName());

let user2 = new User('Maga',22)
let user3 = new User('Gaga',26)
console.log(user);
console.log(user2);
console.log(user3);






class Car{
    constructor(marka,model,year){
        this.marka = marka
        this.model = model
        this.year = year

    }
    getModel(){
        return this.marka
      
        
    }
    getMarka(){
        return this.model               
    }

    getInfo(){
        return (`${this.marka}, ${this.model}, ${this.year}`)
    }
}




let car1 = new Car('BMW', "m5",2020)
// console.log(car1.getModel());
// console.log(car1.getMarka());
console.log(car1.getInfo());

let car2 = new Car('mers', "gle",2026)
let car3 = new Car('lada', "geely",2027)
let car4 = new Car('audi', "a6",2018)

// console.log(car1);
// console.log(car2);
// console.log(car3);
// console.log(car4);

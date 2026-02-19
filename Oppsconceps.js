// OOP (Object-Oriented Programming) is a programming paradigm
// that models real-world entities using classes and objects,
// combining data and behavior into a single unit.



// Encapsulation:
// Keeping variables and functions together inside a class
// and protecting the data is called Encapsulation.

class Print {
  constructor(name) {
    this.firstName = name;
  }

  showName() {
    return 'This is my name ' + this.firstName;
  }
}

const test = new Print('Sehwag');
const test1 = new Print('Sri Prakash');

console.log(test.showName());
console.log(test1.showName());


// Abstraction:
// Showing what to do and hiding how it is done
// is called Abstraction.

class PrintNew {
  PrintName(name) {
    this.firstName = name;
    return 'This is my name ' + this.firstName;
  }
}

const abs = new PrintNew();
console.log(abs.PrintName('Sehwag'));


// Inheritance:
// When a child class accesses the properties and methods
// of a parent class, it is called Inheritance.

class Company {
  constructor(companyName) {
    this.companyName = companyName;
  }

  print() {
    return 'Company name is ' + this.companyName;
  }
}

class OotyBranch extends Company {
  constructor(companyName, branchName) {
    super(companyName);
    this.branchName = branchName;
  }

  print() {
    return super.print() + ', Branch ' + this.branchName;
  }
}

const branch = new OotyBranch('SMS', 'Ooty');
console.log(branch.print());

// 3️⃣ Polymorphism )



// 👉 one method name, different behaviour




// Same method, different output = Polymorphism

class Animal {
    sound() {
        console.log("Animal sound");
    }
}

class Dog extends Animal {
    sound() {
        console.log("Bark");
    }
}

class Cat extends Animal {
    sound() {
        console.log("Meow");
    }
}


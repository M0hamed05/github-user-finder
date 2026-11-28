//typescript can show errors before eccors
//this language is statically typed lanauage like c# i think and can check errors before happens at run time

console.log("s123");

//
//
//Type Annotations And Any Data Type
let theName; //then it took any type if not decalred by initialization or type
let theAge: number = 40;
let hire = true;
//you can add or remove the declare keyword at this case
theName = "ahmed";
console.log(theName);
theName = 1;
console.log(theName);
theName = true;
console.log(theName);

// function add(n1: any, n2: any) {
//   return n1 + n2;
// } not best
function add(n1: number, n2: number) {
  return n1 + n2;
}

//
//
//
//
let all: number | string = "ahmed";
all = 1;
all = "ahmed2";
// all = true; this won't work

// let myFriends = ["ahmed", "ali", "sayed", 10];this cause error as the type of it is string | number
//and there is repeat in for loop that don't work with numbers
let myFriends: string[] = ["ahmed", "ali", "sayed"];

for (let i = 0; i < myFriends.length; i++) {
  console.log(myFriends[i]?.repeat(3));
}

//
//
//
//
let arrayOne: number[] = [1, 2, 3, 4, 5];
let arrayTwo: string[] = ["A", "B", "C"];
let arrayThree: (String | number)[] = [1, 2, 3, "A", "B", "C"];
let arrayFour: (String | number | string[] | boolean)[] = [
  1,
  2,
  3,
  "A",
  "B",
  "C",
  ["D", "E"],
  true,
  false,
];
//or you can just initialize the code with no type entered

//
//
//
//
let ShowMsg = true;

function showDetails(name, age, salary): string {
  if (ShowMsg) {
    return `name is ${name}, age is ${age}, salary is ${salary}`;
  }
  return "error occured";
}
//quick fix option when hovers over the content -> makes the best way
//and you should make a return type

console.log(showDetails("ahmed", 20, 5000));

//
//
//
//
function showData(name: string = "name", age: number, country?: string) {
  return `${name} ${age} ${country}`;
}

//parameter with ? should be at the end, the required should be at the frist
//and if you want to put specific element, it depends on orders so add undefind to what want to skip
//best to be required -> default -> optional
console.log(showData("mohamed", 20));

//
//
//
//
function addAll(...nums: number[]) {
  let result = 0;
  //   for (let i = 0; i < nums.length; i++) {
  //     result += nums[i]!!;
  //   }
  nums.forEach((num) => (result += num));
  return result;
}
console.log(addAll(10, 20, 30, 100, 10.5, +true)); //10.5 works also

//
//
//
//
const addFunction = function (num1: number, num2: number): number {
  return num1 + num2;
};
console.log(addFunction(10, 20));

const addArrowFunction = (num1: number, num2: number): number => num1 + num2;

console.log(addArrowFunction(10, 20));

//
//
//
//
type st = string;
let theName2: st = "Elzero";
// theName2 = 1; won't work

type standnum = string | number;
let all2: standnum = "Elzero";
all2 = 100;

//
//
//
//
type Buttons = {
  up: string;
  right: string;
  down: string;
  left: string;
};

type last = Buttons & {
  x: boolean;
};

function getActions(btns: last) {
  console.log(`Action for button up is ${btns.up}`);
  console.log(`Action for button up is ${btns.right}`);
  console.log(`Action for button up is ${btns.down}`);
  console.log(`Action for button up is ${btns.left}`);
}

getActions({
  up: "jump",
  right: "go right",
  down: "go down",
  left: "go left",
  x: true,
});

//
//
//
//
type nums = 0 | 1 | -1;
function Compare(num1: number, num2: number): nums {
  if (num1 === num2) {
    return 0;
  } else if (num1 > num2) {
    return 1;
  } else {
    return -1;
  }
}

console.log(Compare(20, 20));
console.log(Compare(20, 15));
console.log(Compare(20, 30));

// let myNumber: nums = 100;won't work

//
//
//
//
//Tuple
let article: readonly [number, string, boolean] = [11, "title one", true];
//should be in type format
article = [12, "title two ", false];
// article.push(100); //works if no readonly

const [id, title, published] = article;
console.log(id);
console.log(title);
console.log(published);

//
//
//
//
//Void and never

function logging(msg: string): void {
  console.log(msg);
  return; //void returns undefind
}
console.log(logging("hello"));

function alwaysLog(name: string): never {
  while (true) {
    console.log("name");
  }
}
const fail = (msg: string) => {
  throw new Error(msg);
};
//never means nothing return what  comes after it is unreachable code

//
//
//
//
//enums
const easy = 5;
const hard = 10;

enum kids {
  five = 25,
  six = 30,
}

enum level {
  frist, //starts from 0 and takes 0 and can take function
  easy = kids.five,
  hard = easy + 10,
}

let lvl: string = "easy";

if (lvl === "easy") {
  console.log(level.easy);
}
//also works in switch

//
//
//
//
//type assertions
// let myImg = document.getElementById("my-img") as HTMLImageElement; //have to add html type
// let myImg2 = <HTMLImageElement>document.getElementById("my-img");//another way to give the interface
// console.log(myImg.value);//this won't work, becuase image doesn't have a value
// console.log(myImg.src);
//important<=!!!
let data: any = 1000;
// console.log(data.repeat(3)); //won't show error because of any type
// console.log((data as string).repeat(3));won;t show an error as you add as string element

//
//
//
//
//union and instersection
type A = {
  one: string;
  tow: number;
  three: boolean;
};

type B = A & {
  four: number;
};
type mix = A & B;

function getActions2(btns: A) {
  console.log(`Hello ${btns.one}`);
  console.log(`Hello ${btns.tow}`);
  console.log(`Hello ${btns.three}`);
}

getActions2({ one: "String", tow: 100, three: true });

//
//
//
//
//
let myObject: {
  //you can add readonly property
  username: string;
  id: number;
  hire?: boolean; //? to allow write it or not
  skills: { one: string; two: string };
} = {
  username: "mohamed",
  id: 100,
  hire: true,
  skills: { one: "one", two: "two" },
};
myObject.username = "Osama";
myObject.id = 101;
myObject.hire = false;

console.log(myObject.username);
console.log(myObject.id);
console.log(myObject.hire);
console.log(myObject.skills.one);

//
//
//
//
//interface
interface user {
  id: number;
  username?: string;
  //you can readonly property also
  country?: string;
  sayHello(): void;
  sayWelcome: () => string;
  getDubble(num: number): number;
}

let user: user = {
  id: 100,
  sayHello() {
    console.log("hello");
  },
  sayWelcome() {
    return "welcome";
  },
  getDubble(num) {
    return num * num;
  },
};

console.log(user);

function getData2(data: user) {
  console.log(`id is ${data.id}`);
  console.log(`username is ${data.username}`);
  console.log(`country is ${data.country}`);
}

// getData2({ id: 100, username: "username", country: "egypt" }); //this won't work because of functions added
console.log(user.getDubble(6));

//
//
//
//

interface settings {
  readonly theme: boolean;
  font: string;
}
//note interface doesn't have implmentation
interface settings {
  showSidebar: boolean;
} //this how you add more in the interface

let userSettings: settings = {
  theme: true,
  font: "open sans",
  showSidebar: false,
};

interface prefernces extends settings {
  showAticle: boolean;
}

let userPrefernces: prefernces = {
  theme: true,
  font: "open sans",
  showSidebar: false,
  showAticle: true,
};

// interface all extends settings, prefernces {}
//can inhert more than one by this way
//note interface gives more flexability by allow inherit(extends) more than type alias (attibute type)

class User implements settings {
  font: string;
  showSidebar: boolean;
  //this how you implments interface properties
  //and can be added in constructor place by adding public keyword before it

  private _username: string;
  protected salary: number;
  static staticNumber = 1; //can be private and protected
  msg: () => string;
  constructor(
    username: string,
    salary: number,
    public theme: boolean,
    public readonly test = 1,
    protected test2 = 1,
  ) {
    this.theme = true;
    this.font = "Arial";
    this.showSidebar = false;
    this._username = username;
    this.salary = salary;

    this.msg = function () {
      return `Hello ${this._username} Your Salary is ${this.salary}`;
    }; //this is property
  }

  sayMsg() {
    return `Hello ${this._username} Your Salaryis ${this.salary}`;
  } //this is method

  get username(): string {
    return this._username;
  }
  set username(username) {
    this._username = username;
  }

  static staticFunction() {
    this.staticNumber = 1;
    User.staticNumber = 1;
    //both works
    console.log("staticFunction");
  }
}

let user1 = new User("Elzero", 6000, true);

console.log(user1.username);
user1.username = "username2";
console.log(user1.username);
console.log(user1.msg());
console.log(user1.sayMsg());
User.staticFunction();

//
//
//
//
//abstact class
//just do it in your function, just like interface but must be done in chid classes
abstract class Food {
  constructor(public title: string) {}
  abstract getCookingTime(): void;
}

class Pizza extends Food {
  constructor(
    title: string,
    public price: number,
  ) {
    super(title); //to implement the abstract constructor
  }
  getCookingTime(): void {
    console.log("implemented function from abstract");
  }
}

class Burger extends Food {
  getCookingTime(): void {
    console.log("implemented function from abstract");
  }
}

//
//
//
//
//polymorphism and method override

class Player {
  constructor(public name: string) {}
  attack(): void {
    console.log("Attacking Now");
  }
}

class Amazon extends Player {
  constructor(
    name: string,
    public spears: number,
  ) {
    super(name); //must implement the super constructor
  }
  //attack(): void {} won't wrok because it overrides a top function, so override fixes it
  override attack(): void {
    super.attack();
    console.log("Attacking with Spear");
    this.spears -= 1;
  }
}

let ama = new Amazon("ahmed", 100);

console.log(ama.name);
console.log(ama.spears);
ama.attack();
console.log(ama.spears);

//
//
//
//
//Generics

// function retrunType<GenericType>(val: GenericType):GenericType {
//   return val;
// }//GenericType word can be replaced with any

function returnType<t>(val: t): t {
  return val;
}

console.log(returnType("name"));
console.log(returnType<number>(100));
console.log(returnType(true));
console.log(returnType([1, 2, 3, 4]));
//better than any for safety and more control and better for not making many retunType functions

const returnTypeArrowSyntax = <t>(val: t): t => val;

console.log(returnTypeArrowSyntax(100));

function testType<t>(val: t): string {
  //   return val; won't work
  return `val is ${val}`;
} //can force it to specific return type

console.log(returnType("name"));
console.log(returnType<number>(100));

function multiTypes<t, s>(val: t, val2: s): string {
  return `val 1 is ${val}, val 2 is ${val2}`;
}

console.log(multiTypes("name", 100));
console.log(multiTypes<number, string>(100, "string"));

//
//
//
//
//Generics Classes

class User1<t = string> {
  constructor(public value: t) {}
  show(msg: t): void {
    console.log(`${msg}-${this.value}`);
  }
}

let userOne = new User1("Elzero");
console.log(userOne.value);
userOne.show(`Message`);

let userTwo = new User1<number | string>(100);
console.log(userTwo.value);
userTwo.show("Message");

interface Book {
  itemType: string;
  title: string;
  isbn: number;
}
interface Game {
  itemType: string;
  title: string;
  style: string;
  price: number;
}

class Collection<T> {
  public data: T[] = []; //must add =[] and add value or change it by add ? to make it optional
  //or ! means to tell it will take a value later
  //i think most values in classes must take value if not cases mentioned

  add(item: T) {
    this.data.push(item); //make sure to add this keyword to mention what inside the class
  }
}

let itemOne = new Collection<Book>();
itemOne.add({ itemType: "book", title: "atomic habits", isbn: 150510 });
itemOne.add({ itemType: "book", title: "Dopamine nation", isbn: 150510 });
console.log(itemOne);

let itemTwo = new Collection<Game>();
itemTwo.add({
  itemType: "game",
  title: "battlefield",
  style: "action",
  price: 100,
});
itemTwo.add({
  itemType: "game",
  title: "clash of clans",
  style: "strategy",
  price: 200,
});
console.log(itemTwo);

//there still nothing left to learn
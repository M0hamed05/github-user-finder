"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("s123");
let theName;
let theAge = 40;
let hire = true;
theName = "ahmed";
console.log(theName);
theName = 1;
console.log(theName);
theName = true;
console.log(theName);
function add(n1, n2) {
    return n1 + n2;
}
let all = "ahmed";
all = 1;
all = "ahmed2";
let myFriends = ["ahmed", "ali", "sayed"];
for (let i = 0; i < myFriends.length; i++) {
    console.log(myFriends[i]?.repeat(3));
}
let arrayOne = [1, 2, 3, 4, 5];
let arrayTwo = ["A", "B", "C"];
let arrayThree = [1, 2, 3, "A", "B", "C"];
let arrayFour = [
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
let ShowMsg = true;
function showDetails(name, age, salary) {
    if (ShowMsg) {
        return `name is ${name}, age is ${age}, salary is ${salary}`;
    }
    return "error occured";
}
console.log(showDetails("ahmed", 20, 5000));
function showData(name = "name", age, country) {
    return `${name} ${age} ${country}`;
}
console.log(showData("mohamed", 20));
function addAll(...nums) {
    let result = 0;
    nums.forEach((num) => (result += num));
    return result;
}
console.log(addAll(10, 20, 30, 100, 10.5, +true));
const addFunction = function (num1, num2) {
    return num1 + num2;
};
console.log(addFunction(10, 20));
const addArrowFunction = (num1, num2) => num1 + num2;
console.log(addArrowFunction(10, 20));
let theName2 = "Elzero";
let all2 = "Elzero";
all2 = 100;
function getActions(btns) {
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
function Compare(num1, num2) {
    if (num1 === num2) {
        return 0;
    }
    else if (num1 > num2) {
        return 1;
    }
    else {
        return -1;
    }
}
console.log(Compare(20, 20));
console.log(Compare(20, 15));
console.log(Compare(20, 30));
let article = [11, "title one", true];
article = [12, "title two ", false];
const [id, title, published] = article;
console.log(id);
console.log(title);
console.log(published);
function logging(msg) {
    console.log(msg);
    return;
}
console.log(logging("hello"));
function alwaysLog(name) {
    while (true) {
        console.log("name");
    }
}
const fail = (msg) => {
    throw new Error(msg);
};
const easy = 5;
const hard = 10;
var kids;
(function (kids) {
    kids[kids["five"] = 25] = "five";
    kids[kids["six"] = 30] = "six";
})(kids || (kids = {}));
var level;
(function (level) {
    level[level["frist"] = 0] = "frist";
    level[level["easy"] = 25] = "easy";
    level[level["hard"] = 35] = "hard";
})(level || (level = {}));
let lvl = "easy";
if (lvl === "easy") {
    console.log(level.easy);
}
let data = 1000;
function getActions2(btns) {
    console.log(`Hello ${btns.one}`);
    console.log(`Hello ${btns.tow}`);
    console.log(`Hello ${btns.three}`);
}
getActions2({ one: "String", tow: 100, three: true });
let myObject = {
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
let user = {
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
function getData2(data) {
    console.log(`id is ${data.id}`);
    console.log(`username is ${data.username}`);
    console.log(`country is ${data.country}`);
}
console.log(user.getDubble(6));
let userSettings = {
    theme: true,
    font: "open sans",
    showSidebar: false,
};
let userPrefernces = {
    theme: true,
    font: "open sans",
    showSidebar: false,
    showAticle: true,
};
class User {
    theme;
    test;
    test2;
    font;
    showSidebar;
    _username;
    salary;
    static staticNumber = 1;
    msg;
    constructor(username, salary, theme, test = 1, test2 = 1) {
        this.theme = theme;
        this.test = test;
        this.test2 = test2;
        this.theme = true;
        this.font = "Arial";
        this.showSidebar = false;
        this._username = username;
        this.salary = salary;
        this.msg = function () {
            return `Hello ${this._username} Your Salary is ${this.salary}`;
        };
    }
    sayMsg() {
        return `Hello ${this._username} Your Salaryis ${this.salary}`;
    }
    get username() {
        return this._username;
    }
    set username(username) {
        this._username = username;
    }
    static staticFunction() {
        this.staticNumber = 1;
        User.staticNumber = 1;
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
class Food {
    title;
    constructor(title) {
        this.title = title;
    }
}
class Pizza extends Food {
    price;
    constructor(title, price) {
        super(title);
        this.price = price;
    }
    getCookingTime() {
        console.log("implemented function from abstract");
    }
}
class Burger extends Food {
    getCookingTime() {
        console.log("implemented function from abstract");
    }
}
class Player {
    name;
    constructor(name) {
        this.name = name;
    }
    attack() {
        console.log("Attacking Now");
    }
}
class Amazon extends Player {
    spears;
    constructor(name, spears) {
        super(name);
        this.spears = spears;
    }
    attack() {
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
function returnType(val) {
    return val;
}
console.log(returnType("name"));
console.log(returnType(100));
console.log(returnType(true));
console.log(returnType([1, 2, 3, 4]));
const returnTypeArrowSyntax = (val) => val;
console.log(returnTypeArrowSyntax(100));
function testType(val) {
    return `val is ${val}`;
}
console.log(returnType("name"));
console.log(returnType(100));
function multiTypes(val, val2) {
    return `val 1 is ${val}, val 2 is ${val2}`;
}
console.log(multiTypes("name", 100));
console.log(multiTypes(100, "string"));
class User1 {
    value;
    constructor(value) {
        this.value = value;
    }
    show(msg) {
        console.log(`${msg}-${this.value}`);
    }
}
let userOne = new User1("Elzero");
console.log(userOne.value);
userOne.show(`Message`);
let userTwo = new User1(100);
console.log(userTwo.value);
userTwo.show("Message");
class Collection {
    data = [];
    add(item) {
        this.data.push(item);
    }
}
let itemOne = new Collection();
itemOne.add({ itemType: "book", title: "atomic habits", isbn: 150510 });
itemOne.add({ itemType: "book", title: "Dopamine nation", isbn: 150510 });
console.log(itemOne);
let itemTwo = new Collection();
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
//# sourceMappingURL=index.js.map
let names = ["zeeshan", "saqlain", "awais"];
console.log(names[2]);

names.push("adil");
console.log(names);


names.pop();
names.pop();
console.log(names);

console.log(names.length);
console.log(names.indexOf("zeeshan"));

names.map((nm) => {
    console.log("Hi" + nm);
});

const newArray = names.filter((nm) =>{
      if (nm.includes("saqlain") == false) {
        return nm;
    }
});
  
console.log(newArray);

if (names.includes("adil")) {
    console.log("Yes adil is here");
}


// 1 for add, 2 for search ,3 quit

// prompt
// let arra
// do
// prompt
// 1 prompt user
// 2 for index of
// 3 quit 
// while



const carinfo = {
    make: "toyota",
    model: "2008",
    variant: "corolla",
    ownername: "jhon",
    age: 20,
};

console.log(carinfo.variant);

console.log(carinfo);


// And Operators
let age = 20;
let hasliscence = true;

// Condiyions must be true
if(age => 18 && hasliscence) {
    console.log("you can drive a car!");
} else 
{
    console.log("you CANNOT drive a car yet");
};

// The OR (||) Operators 

let isBirthday = false;
let gotGoodGrades = true;

if (isBirthday || gotGoodGrades) {

    console.log("you have a ice cream!");
}
else
{
    console.log("No ice creame is today");
}


// NOT Operators (!)

let isRaining = true;
let isNotRaining = !isRaining;

console.log("Is it raining?", isRaining);
console.log("Is it NOT raining?", isNotRaining);

const product = {
    price: 200,
    name: RemotePlayback,
    use: AbortController,
    username: "saqlain",


};

console.log(product); 
console.log(product.name);
console.log(product.username);
console.log(product.use);
console.log(product.price);
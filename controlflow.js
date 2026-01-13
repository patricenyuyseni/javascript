//check is the number is positive
const number = 7;
if (number > 0) {
    console.log("the number is positive");

}
else if (number == 0) {
    console.log("the number is 0")
}
else {
        console.log("the number is negative")
    
}

console.log("the if...else if...else staemenet is easy");

// program using switch statements
let a = 2;
switch (a) {
    case 1:
        a = 'one';
        break;
    case 2:
        a = 'two';
        break;
    default:
        a = 'not found';
        break;
}
console.log(`the new value is ${a}`); // the value is two
//uding ternary operator

//multiple case switch program
let fruit = 'apple';
switch (fruit) {
    case 'apple':
    case 'mango':
    case 'pineapple':
        console.log(`${fruit} is a fruit.`)
        break;
    case 'carrot':
        console.log(`${fruit} is a vegetable.`);
        break;
    default:
        console.log(`${fruit} is available.`);
        break;
}
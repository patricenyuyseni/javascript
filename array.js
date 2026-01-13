const myArray = ["h", "e", "l", "l", "o"]; //first elementconsole.log(myArray[0])//"h"//second elementconsole.log(myArray[1])//"e"//last elementconsole.log(myArray[4])//"o"const dailyActivities = ['eat', 'sleep', 'work']let newRoutine = ['exercise']//remove the last elementdailyActivities.pop()console.log(dailyActivities)console.log(dailyActivities)dailyActivities.push('exercise')console.log(dailyActivities)console.log(dailyActivities.shift())dailyActivities.sort();console.log(dailyActivities);const position =dailyActivities.indexOf('sleep');console.log(position);const newdailyActivities = dailyActivities.slice(1);console.log(newdailyActivities);const routine = dailyActivities.concat(newRoutine);console.log(routine);


//first element
console.log(myArray[0]); //"h"

//second element
console.log(myArray[1]); //"e"

//last element
console.log(myArray[4]); //"o"

const dailyActivities = ["eat", "sleep", "work"];
let newRoutine = ["exercise"];

//remove the last element
dailyActivities.pop();
console.log(dailyActivities);

console.log(dailyActivities);
dailyActivities.push("exercise");
console.log(dailyActivities);

console.log(dailyActivities.shift());

dailyActivities.sort();
console.log(dailyActivities);

const position = dailyActivities.indexOf("sleep");
console.log(position);

const newdailyActivities = dailyActivities.slice(1);
console.log(newdailyActivities);

const routine = dailyActivities.concat(newRoutine);
console.log(routine);

const months = ["jan", "march", "April", "June"];
months.splice(1, 0, "Feb");

console.log(months);

months.splice(4, 1, "may");
console.log(months)
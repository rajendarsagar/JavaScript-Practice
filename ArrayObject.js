const Students = [
    {name: "Alice", score: 20}, 
    {name: "Bob", score: 22}, 
    {name: "Charlie", score: 21},
    {name: "David", score: 23},
    {name: "Eve", score: 24}
];

const result = Students.filter(student => student.score > 22);
const totalScore = result.reduce((total, hello) => {return total += hello.score}, 0);
//.map(student => student.name).reduce((total, student) => {return total += student.score;});
console.log(result);
console.log(totalScore);
//const UNames = result.map(student => student.name = student.name. ());
//console.log(UNames);
// do while loop
let i = 1;
do {
  // i = 5
  console.log(i);
  i++;    // i = 6
} while(i<=5);  // 6<=5 -> false

// Object
let student = {
  name : "suriya",
  location : 'Chennai',
  mark : 485
}

console.log(student);

console.log(student.name);
console.log(student["location"]);

// to change the value:
student.location = "Porur";
console.log(student);

// to change the key:
student.studentName = student.name;
delete student.name;

console.log(student);

// set time out
setTimeout(() => {
  console.log("Javascript");
}, 3000);

console.log("Starting");

setTimeout(()=>{
  console.log("Middle");
}, 4000);

console.log("Ending");
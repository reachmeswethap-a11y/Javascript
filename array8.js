// conditonal flow statement

for(let i=0; i<=5; i++) //6<=5  -> false
{
  // i=5
  console.log(i);
  // i++ -> i=6
}

for(let i=10; i>=5; i--)
{
  console.log(i);
}

for(let j=1; j<=3; j++)
{
  console.log("Javascript");
}

// while loop
let i=0;
while(i<=3)   //4<=3  -> false
{
  // i=3
  console.log(i);
  i++;  // i=4
}

console.log("-----------");

let j = 5;
while(j>=2)   //1>=2  -> false
{
  // j = 2
  console.log(j);
  j--;    // j-- -> j = 1
}

// for of loop
let marks = [90, 94, 87, 99, 81];
console.log(marks);

for(let num of marks)
{
  console.log(num);
}

let name = "sujith";
console.log(name);

for(let str of name)
{
  console.log(str);
}

let student = {
  name : "suriya",
  location : 'chennai',
  mark : 481
}
console.log(student);

for(const value in student)
{
  // console.log(`${value} : ${student[value]}`);
  console.log(value + " : " + student[value])
}
// nested if condition
let quantity = "Good";
let price = 75;

if(price <= 50)   // 75 <= 50   -> false
{
  console.log("buy apple in another shop");
}
else
{
  console.log("Check the quantity");
  if(quantity == "Good")
  {
    console.log("Buy the apple");
  }
  else
  {
    console.log("Don't buy the apple in this shop");
  }
}

let num1 = 100;     // number 
let num2 = "100";   // string 

console.log(num1==num2);    // it will check only value
console.log(num1===num2);   // it will check both data types and value

let isBoolean1 = true;
let isBoolean2 = "true";
console.log(isBoolean1==isBoolean2);
console.log(isBoolean1===isBoolean2);

let mark = 58;
if(mark >= 90)    //68 >= 90  -> false
{
  console.log("O grade");
}
else if(mark >= 80)   // 68 >= 80 -> false
{ 
  console.log("A grade");
}
else if(mark >= 70)   // 68 >= 70 -> false
{
  console.log("B grade");
}
else if(mark >= 60)   // 68 >= 60 -> true
{
  console.log("C grade");
}
else
{
  console.log("Fail");
}

let laptop = "HP";

if(laptop == "DELL")    // HP == DELL -> false
{
  console.log("Dell laptop");
}
else if(laptop == "Asus") // HP == Asus -> false
{
  console.log("Asus laptop");
}
else if(laptop == "Lenovo") // HP == Lenovo -> false
{
  console.log("Lenovo Laptop");
}
else 
{
  console.log("Some other laptop");
}

let age = 23;
// 23 >= 18 -> true
let vote = age >= 18 ? "can able to vote" : "cannot able to vote";
console.log(vote);

let day = 5;

switch(day)
{
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  default:
    console.log("Weekends");
}

let fruit = "Apple"

switch(fruit)
{
  case "Mango":
    console.log("It's mango fruit");
    break;
  case "Apple":
    console.log("It's apple fruit");
    break;
  default:
    console.log("It's not a fruit");
}
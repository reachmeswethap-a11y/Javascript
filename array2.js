// Employee Bonus calculation

let salary=30000;
let experience=6;
let rating=9;

let bonus=0;
if(experience > 5){
    bonus=salary*0.10;
}
if(rating >8){
    bonus=bonus+5000;
}

let finalSalary=salary+bonus

console.log("Original salary:",salary);
console.log("Total Bonus:",bonus)
console.log("finalsalary:",finalSalary)

//Task 2
// shopping cart discount

let amount=4000;
let isPremium=true;
let discount=0;

if (amount > 3000){
    discount=amount*0.10
}

if(isPremium){
    discount=discount+200

}
let finalAmount=amount-discount

console.log("Purchase amount:",amount);
console.log("Total bonus",discount);
console.log("Paid amount",finalAmount);

//Task 3
//ATM withdrawl must be multiple of 100

let balance=10000;
let withdrawAmount=2500;

if(withdrawAmount % 100 ===0 && withdrawAmount <=balance){
    balance=balance-withdrawAmount;
    console.log("Remaining balance:",balance);

}
else{
    console.log("Transaction failed");
}

//Task 4
//Triangle validation

let angle1 = 60;
let angle2 = 60;
let angle3 = 60;
let total = angle1 + angle2 + angle3;
if (angle1 > 0 && angle2 > 0 && angle3 > 0 && total === 180) {

    console.log("Valid Triangle");

} else {

    console.log("Invalid Triangle");

}

//Task 5





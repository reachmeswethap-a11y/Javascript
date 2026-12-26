let fruits=["apple","Banana","Orange","Mango","Grapes"];
console.log("Fruits Array:",fruits);
//Push method
fruits.push("PineApple")
console.log("PUSH:",fruits);
// Pop method
fruits.pop();
console.log("POP:",fruits);
// Unshift method
fruits.unshift("Watermelon");
console.log("UNSHIFT:",fruits);
//Shift method
fruits.shift();
console.log("SHIFTET:",fruits);
//Slice an array
let newFruits=fruits.slice(0,4);
console.log("Sliced Array:",newFruits);
//splice an array
fruits.splice(3,1);
console.log("splice Array",fruits);
//Splice an array - adding elements between the elements
fruits.splice(2,0,"kiwi");
console.log("After Adding kiwi:",fruits);
//splice an array-Replace orange with papaya
fruits.splice(3,1,"Papaya");
console.log("After Replacing Orange with Papaya;",fruits);


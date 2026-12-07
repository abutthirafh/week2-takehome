// Add up 1 to 100 and print the sum
let sum = 0;
for(let a = 1; a <= 100; a++){
    sum += a;
}
console.log(`${sum}`);
// Print all even numbers from 1 to 20
console.log("-------\n-------");
for(let a = 1; a <= 20; a++){
    if(a % 2 === 0){
        console.log(`${a}`);
    }
}git 
// Print all odd numbers from 20 to 1
console.log("-------\n-------");
for(let a = 20; a >= 1; a--){
    if(a % 2 !== 0){
        console.log(`${a}`);
    }
}   
let numbers = [1, 2, 3, 4, 5];
let reversed = [];
// starting from last index and pushing in the array
for( let i = numbers.length - 1; i>=0; i--){
  reversed.push(numbers[i]);
}
console.log("Original Array:", numbers);
console.log("Reversed Array:", reversed)
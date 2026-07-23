let numbers = [1,2,3,4,2,3,4,5,6]
let newArr=[]

for(let i=0; i<numbers.length; i++){
  let found=false;
  //second loop to check every index of new arr


  for(let j=0; j<newArr.length;j++){
   
   
    if (numbers[i] === newArr[j]) {
            found = true;
        }
      }
   
      if(!found){
      newArr.push(numbers[i]);
    }
}


console.log("Original Array: ", numbers);
console.log("Array without duplicates: ",newAr)
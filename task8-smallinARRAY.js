let arrNumbers = [10,7,4,9,3,6,8]
let largest=arrNumbers[0];

for(let i=1; i<arrNumbers.length; i++){
    if(arrNumbers[i]<largest){
        largest=arrNumbers[i];
    }
}
console.log("Smallest Number is", largest);


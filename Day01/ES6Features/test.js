// spread 
const arr=[5,4,3];
 
// rest
function sum(multi,...numbers){
    return numbers.reduce((a,b)=>(a+b),0);
}

console.log(sum(10,...arr))


const user={name:"Mg Mg", role:"Developer"}
const updatedUser={...user,country:"Myanmar"}

console.log(updatedUser)

// default parameters

const calculateTax=(price, tax=0.05) => price + price* tax;
console.log(calculateTax(100))
console.log(calculateTax(100,0.1))

 
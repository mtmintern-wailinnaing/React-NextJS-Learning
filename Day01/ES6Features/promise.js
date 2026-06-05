// Promise
const fetchData=new Promise((resolve, reject)=>{
    setTimeout(()=>resolve('Data Fetched!'),1000);
});

fetchData
.then((data)=>console.log(data))
.catch((error)=>console.error(error))

const fetchUserData=new Promise((resolve,reject)=>{
    let success= false;
    setTimeout(() => {
        if(success){
            resolve({id:1,name:"Mg MG"})
        }else{
            reject("Failed to fetch")
        }
    }, 1500);

})

fetchUserData
.then(data=>console.log("Success" , data))
.catch(error=>console.error("Error",error))
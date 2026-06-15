 

export const getUser= (async()=>{
    const res= await fetch("https://jsonplaceholder.typicode.com/users/1");
    return await res.json();
})
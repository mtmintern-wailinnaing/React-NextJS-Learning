interface EmployeeProps{
    name:string;
    position:string;
    salary:number;
}
export default function Employee({name,position,salary}:EmployeeProps){
    return (
        <>
        <h1>Name : {name}</h1>
        <h2>Position : {position}</h2>
        <h3>Salary : {salary + 2} </h3>
        </>
    )
}
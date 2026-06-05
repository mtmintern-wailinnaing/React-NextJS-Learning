const teamA=['Mg Mg','Ma Ma','Mya Mya']
const teamB=[]; 
return [name,...teamA]



function joinTeams(teamA,teamB=[]){
    return [...teamA,...teamB];
}

console.log(joinTeams(['Alice', 'Bob'], ['Charlie', 'David']));
console.log(joinTeams(['Alice', 'Bob']));

const arr=["rate 01",2,3,4,5]

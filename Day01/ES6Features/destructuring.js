const createPlayer=(name,role,score=0)=>{
    const playerInfo={
        name,
        role,
        score,
        isActive:true
    }
    return playerInfo;
}

const newPlayer=createPlayer("Mg Mg","Jungle");
const {name,role,isActive}=newPlayer;

console.log(`${name} is playing at ${role} role and the player is ${isActive} ?   "online":"offline" `)
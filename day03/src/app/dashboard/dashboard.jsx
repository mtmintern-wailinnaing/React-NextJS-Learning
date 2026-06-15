import { getUser } from "../lib/users";

export default async function Dashboard(){
    const user= await getUser();
    return <h1>Dashboard - hello - {user.name}</h1>
}
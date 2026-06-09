 
import { createContext, useState } from 'react';  
const AuthContext= createContext();
function AuthProvider({children}){

 
    const [user,setUser]=useState(
        ()=>{
            const savedUser=localStorage.getItem("activeUser");
            return savedUser? JSON.parse(savedUser):null;
        }
    );
    const login=(email,password)=>{
        const existingUsers=JSON.parse(localStorage.getItem("allUsers")) || [];

        const foundUser=existingUsers.find(
            (u)=>u.email===email && u.password === password
        );

        const userData={email:foundUser.email,password:foundUser.password,token:"fake-jwt-token"}
        setUser(userData); 
        localStorage.setItem("activeUser",JSON.stringify(userData));
    }
    const logout=()=>{
        setUser(null);
        localStorage.removeItem("activeUser");
    }

    const registerUser=(newUserData)=>{
        const existingUsers=JSON.parse(localStorage.getItem("allUsers")) || [];

        const isEmailTaken=existingUsers.some(u=>u.email===newUserData.email);
        if(isEmailTaken){
            throw new Error ("This email is already taken...");
        }

        existingUsers.push({email:newUserData.email,password:newUserData.password});
        localStorage.setItem("allUsers",JSON.stringify(existingUsers));
    }
    return (
        <AuthContext.Provider value={{user,login,logout,registerUser}}>
            {children}
        </AuthContext.Provider>
    )
}

export {AuthContext};
export default AuthProvider;
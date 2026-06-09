import { useContext } from "react"
import { AuthContext as ActualAuthContext } from "../context/AuthContext"

export const useAuth=()=>{
    const context=useContext(ActualAuthContext);
    if(!context){
        throw new Error("useAuth must be within an AuthProvider");
    }
    return context;
}
import { createContext, useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
 

const TodoContext= createContext();
function TodoProvider({children}){
    const {user} =useAuth();
    const [allTodos,setAllTodos] = useState(()=>{
        const savedAllTodos= localStorage.getItem("myTodos");
        return savedAllTodos ? JSON.parse(savedAllTodos) : [];
    });

    useEffect(()=>{
        localStorage.setItem("myTodos",JSON.stringify(allTodos));
    },[allTodos]);

    const currentUserTodos=allTodos.filter(todo=>todo.userId===user?.email);
    // create todo
    const addTodo=(title)=>{
        const newTodo={
            id:Date.now().toString(),
            title,
            userId:user.email,
            isCompleted:false,
        };
        setAllTodos((prev)=>[newTodo,...prev])
    }

    // update status
    const toggleTodo=(id)=>{
        setAllTodos((prev)=>
        prev.map((todo)=>
        todo.id===id ?{...todo,isCompleted:!todo.isCompleted} : todo)
        );
    };

    // update title
    const editTodo=(id,newTitle)=>{
        setAllTodos((prev)=>
        prev.map((todo)=>
        todo.id===id ? {...todo,title:newTitle} : todo
        ));
    };

    // destroy task
    const deleteTodo=(id)=>{
        setAllTodos((prev)=>prev.filter((todo)=>todo.id !== id));
    }

    return (
        <TodoContext.Provider value={{todos:currentUserTodos,addTodo,toggleTodo,editTodo,deleteTodo}}>
            {children}
        </TodoContext.Provider>
    )
}
export {TodoContext};
export default TodoProvider;
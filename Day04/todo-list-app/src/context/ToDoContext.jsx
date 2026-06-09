import { createContext, useEffect, useState } from "react";

const TodoContext= createContext();
function TodoProvider({children}){
    const [todos,setTodos] = useState(()=>{
        const savedTodos= localStorage.getItem("myTodos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    useEffect(()=>{
        localStorage.setItem("myTodos",JSON.stringify(todos));
    },[todos]);

    // create todo
    const addTodo=(title)=>{
        const newTodo={
            id:Date.now().toString(),
            title,
            isCompleted:false,
        };
        setTodos((prev)=>[newTodo,...prev])
    }

    // update status
    const toggleTodo=(id)=>{
        setTodos((prev)=>
        prev.map((todo)=>
        todo.id===id ?{...todo,isCompleted:!todo.isCompleted} : todo)
        );
    };

    // update title
    const editTodo=(id,newTitle)=>{
        setTodos((prev)=>
        prev.map((todo)=>
        todo.id===id ? {...todo,title:newTitle} : todo
        ));
    };

    // destroy task
    const deleteTodo=(id)=>{
        setTodos((prev)=>prev.filter((todo)=>todo.id !== id));
    }

    return (
        <TodoContext.Provider value={{todos,addTodo,toggleTodo,editTodo,deleteTodo}}>
            {children}
        </TodoContext.Provider>
    )
}
export {TodoContext};
export default TodoProvider;
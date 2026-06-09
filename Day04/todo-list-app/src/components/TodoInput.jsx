import { useForm } from "react-hook-form";
import { useTodo } from "../hooks/useTodo";
import { zodResolver } from '@hookform/resolvers/zod/src/zod';
import z from "zod";

const TodoSchema=z.object({
    todoText: z
    .string()
    .min(3,"Title must have minimum 3 characters...")
    .trim()
});

export default function TodoInput(){
    const {addTodo} = useTodo();

    const {
        register,
        handleSubmit,
        reset,
        formState: {errors}
    }= useForm({
        resolver: zodResolver(TodoSchema)
    });
    
    const onSubmit=(data)=>{
        addTodo(data.todoText);
        reset();
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          {...register("todoText")}
          placeholder="What is your plan"
          className="flex-1 border-2 border-gray-200 p-3 rounded-lg outline-none focus:border-blue-500 transition-all text-base"
        />
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 rounded-lg transition-colors shadow"
        >
          Add Task
        </button>
      </div>
       
      {errors.todoText && (
        <p className="text-red-500 text-sm font-semibold pl-1">{errors.todoText.message}</p>
      )}
    </form>
    )
}
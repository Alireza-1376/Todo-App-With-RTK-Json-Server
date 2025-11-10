import { useState } from "react";
import { useDispatch } from "react-redux";
import { postTodo } from "../redux/todoSlice/TodoSlice";

const Form = () => {
    const [inputValue , setInputValue] = useState("");
    const dispatch = useDispatch();
    function addTodo(e){
        e.preventDefault();
        const newTodo ={
            title :inputValue ,
            isCompleted : false ,
            id:String(Date.now()),
        }
        dispatch(postTodo(newTodo));
        setInputValue("")
    }
    return (
        <form onSubmit={(e)=>{addTodo(e)}} className="flex flex-col items-start w-full sm:max-w-xl gap-2">
            <label htmlFor="name">Name :</label>
            <input value={inputValue} onChange={(e)=>{setInputValue(e.target.value)}} type="text" placeholder="Add todo..." className="w-full border border-gray-400 py-1 px-2 rounded-md"/>
            <button type="submit" className="bg-blue-500 text-white px-8 py-1 rounded-md">Submit</button>
        </form>
    );
}

export default Form;

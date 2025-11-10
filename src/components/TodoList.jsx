import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteTodo, getTodos, updateTodo } from "../redux/todoSlice/TodoSlice";

const TodoList = () => {
    const {todos} = useSelector((state) => state.todos);
    const dispatch = useDispatch();
    useEffect(()=>{
        dispatch(getTodos());
    },[])

    return (
        <div className="w-full sm:max-w-xl mt-6">
            {todos.length > 0 && <div className="border border-b-0 border-gray-300">
                {todos.map((item) => {
                    return (
                        <div key={item?.id} className={`${item.isCompleted ? "bg-blue-100" : ""} flex items-center justify-between border-b border-gray-300 w-full p-1`}>
                            <div className="flex items-center gap-2">
                                <input checked={item.isCompleted} onChange={()=>{dispatch(updateTodo({id:item.id , isCompleted : !item.isCompleted , title : item.title}))}} type="checkbox" />
                                <p>{item?.title}</p>
                            </div>
                            <div>
                                <button type="button" onClick={()=>{dispatch(deleteTodo({id:item.id}))}} className="bg-red-500 text-white px-4 py-1 rounded-md">Delete</button>
                            </div>
                        </div>
                    )
                })}
            </div>}
        </div>
    );
}

export default TodoList;

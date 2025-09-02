import { useState } from "react";
import { useSelector,useDispatch } from "react-redux";
import { addTodo,dltTodo } from "./todoSlice";

function App (){
    const [text, setText] = useState(" ")
    const todos = useSelector((state)=> state.todo)
    const dispatch = useDispatch()

const handleAdd =()=>{
    if (text.trim()!=="" )  
    dispatch (addTodo(text))
    setText("")
}



return (
     <div>
        <input
         type="text" 
         value = {text}
         onChange={(e) => setText(e.target.value)}
         placeholder="enter todo...."
         />

         <button 
         onClick={handleAdd}
         >
            ADD
         </button>
        

        <ul>
            {todos.length===0?(
                <p>No items yet....</p>
            ):(
                todos.map ((todo)=>(
                    <li
                    key={todo.id}

                    >
                        <span>{todo.text}</span>
                        <button onClick={()=>dispatch(dltTodo(todo.id))}>

                    delete
                        </button>
                    </li>
                ))
            )}
        </ul>
        
     </div>
)
}

export default App
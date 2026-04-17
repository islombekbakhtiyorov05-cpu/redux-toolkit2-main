import { BiSolidEdit, BiSolidTrash } from "react-icons/bi";
import "./TodoList.scss";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, updateTodo } from "../../Slice/TodoSlice";
import { useState } from "react";


const TodoList = () => {

  const state = useSelector(state => state.TodoSlice.List)
const [selectedId, setSelectedId] = useState(null);
  
const dispatch = useDispatch()

function AddTodo (e){
e.preventDefault();
let inputValue = e.target[0].value
let obj = {
  id:Date.now(),
  name:inputValue
}
e.target[0].value = ""
dispatch (addTodo(obj))
}

  return (
    <div className="TodoList">
      <div className="Todo">
        <form onSubmit={(e) => AddTodo(e)} action="">
          <input type="text" />
          <button >Add item</button>
        </form>
        <div className="items">
          {/* <div className="item">
            <input type="checkbox" />
            <span>Lorem ipsum dolor sit.</span>
            <div className="icons">
              <BiSolidEdit className="edit" />
              <BiSolidTrash className="delete" />
            </div>
          </div>  */}
          {
            state && state.map((item) => (
              
              <div key={item.id} className="item">
            <input type="checkbox" />
            <span>{item.name}</span>
            <div className="icons">
              <BiSolidEdit onClick={() => setSelectedId(item.id)} className="edit" />
              <BiSolidTrash onClick={() => dispatch(deleteTodo(item.id))} className="delete" />
            </div>
          </div> 
            ))
          }
        </div>
      </div>
    </div>
  );
};

export default TodoList;

import "./App.css";
import AppName from "./component/AppName";
import AddToDo from "./component/AddTodo";
import ToDoitem from "./component/Todoitem";
import ToDoItems from "./component/ToDOitems";
function App() {
  return (
    <>
      <center className="todo-caintainer">
        <AppName />
        <AddToDo />
        <div className="items-container">
          <ToDoitem />
          <ToDoItems />
        </div>
      </center>
    </>
  );
}

export default App;

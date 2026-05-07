import AddItems from "./components/AddItems";
import TitleBar from "./components/TitleBar";
import ItemMapped from "./components/ItemMapped";
import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import { TodoContext } from "./store/todo-items-store";

export default function App() {
  const todoItemData = [
    { todoName: "Dil", todoDate: "28/9" },
    { todoName: "Yash", todoDate: "23/4" },
    { todoName: "Urv", todoDate: "19/1" },
  ];

  const [todoItemState, setTodoItemState] = useState();

  const addData = (todoName, todoDate) => {
    console.log(`Name of this: ${todoName}, Date of this: ${todoDate}`);
    const newData = [
      ...todoItemData,
      { todoName: todoName, todoDate: todoDate },
    ];
    setTodoItemState(newData);
  };

  const deleteData = (todoName) => {
    console.log(
      `Delete this fucking shit right now: Name of this: ${todoName}`,
    );
    const newData = [
      ...todoItemData,
      { todoName: todoName, todoDate: todoDate },
    ];
    setTodoItemState(newData);
  };

  const defaultValue = [{ todoName: "Jai", todoDate: "1/2" }];

  return (
    <TodoContext.Provider value={todoItemState}>
      <TitleBar />
      <AddItems addData={addData} />
      <ItemMapped todoItemState={todoItemState} deleteData={deleteData} />
    </TodoContext.Provider>
  );
}

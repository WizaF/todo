import React, { useContext } from "react";
import ItemList from "./ItemList";
import { TodoContext } from "../store/todo-items-store";

export default function ItemMapped({ deleteData }) {
  const todoItemState = useContext(TodoContext);
  console.log(todoItemState);
  return (
    <div>
      {todoItemState.map((item) => (
        <ItemList
          key={item.todoName}
          todoName={item.todoName}
          todoDate={item.todoDate}
        />
      ))}
    </div>
  );
}

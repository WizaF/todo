import { useState } from "react";

function AddItems({ todoItemState, addData }) {
  const [todoItemName, setTodoItemName] = useState("");
  const [todoItemDate, setTodoItemDate] = useState("");

  const handleNameChange = (e) => {
    setTodoItemName(e.target.value);
  };

  const handleDateChange = (e) => {
    setTodoItemDate(e.target.value);
  };

  return (
    <div className="container text-center">
      <div className="row kg-row">
        <div className="col-6">
          <input
            type="text"
            placeholder="Enter Todo Here"
            value={todoItemName}
            onChange={(p) => {
              handleNameChange(p);
            }}
          />
        </div>
        <div className="col-4">
          <input
            type="date"
            onChange={(p) => {
              handleDateChange(p);
            }}
          />
        </div>
        <div className="col-2">
          <button
            type="button"
            className="btn btn-success kg-button"
            onClick={() => addData(todoItemName, todoItemDate)}
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddItems;

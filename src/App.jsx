import { useState } from "react";
import "./App.css";
import Food from "./Food";
import Friends from "./Friends";
import Friend from "./Friend";

function App() {

  const person = {
    name: "ruhul",
  };

  const device = {
    name: ["iphone", "samsung", "oppo"],
    price: 50000,
  };

  const todo = {
    name: ["learn react", "learn vue", "learn angular"],
    status: ["in progress", "completed", "not started"],
    priority: ["high", "medium", "low"],
  };

  return (
    <>
      <h1>Welcome to react practice with vite</h1>

      {/* <Food foodName="pasta " time={30} calories={100} done={true} /> */}
      <Friends></Friends>
      {/* 
      <Hobby></Hobby>
      <Developer name="karim" tech="react"></Developer>
      <Developer name="rahim" tech="vue"></Developer>
      <Device name={device.name[0]} price={device.price}></Device>
      <Device name={device.name[1]} price={device.price}></Device>
      <Device name={device.name[2]} price={device.price}></Device> */}
      <TodoList></TodoList>
    </>
  );
}

function TodoList() {
  const [todos, setTodos] = useState([]);
  const [statusValue, setStatus] = useState("");
  const [priorityValue, setPriority] = useState("");
  const [nameValue, setName] = useState("");
  const handleTodo = () => {
    const newTodo = {
      name: nameValue,
      status: statusValue,
      priority: priorityValue,
    };
    setTodos([...todos, newTodo]);
    setName("");
    setStatus("");
    setPriority("");
  };
  return (
    <>
      <h2>Todo List</h2>
      <div className="todo-input">
        <input
          type="text"
          placeholder="Type your name"
          value={nameValue}
          onChange={(e) => setName(e.target.value)}
        />
        {/* Status select */}
        <select value={statusValue} onChange={(e) => setStatus(e.target.value)}>
          <option value="">Select status</option>
          <option value="completed">Completed</option>
          <option value="not started">Not Started</option>
        </select>

        {/* Priority select */}
        <select
          value={priorityValue}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option value="">Select priority</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <button
          style={{
            backgroundColor: "blue",
            color: "white",
            padding: "10px",
            borderRadius: "5px",
          }}
          onClick={handleTodo}
          type="button"
        >
          add todo
        </button>
      </div>
      <div className="card-container">
        {todos.map((todo, index) => (
          <h4 className="card-design" key={index}>
            <p>Name: {todo.name}</p>
            <p>Status: {todo.status}</p>
            <p>Priority: {todo.priority}</p>
          </h4>
        ))}
      </div>
    </>
  );
}

function Device({ name, price }) {
  return (
    <h2>
      my device is {name} and price is {price}
    </h2>
  );
}

// function Friends() {
//   const name = ["karim", " hadi"];
//   return <h2>hi i am friends {name[0]}</h2>;
// }

function Hobby() {
  const hobby = ["cricket", "football", "coding"];
  return <h2 className="hobby">my hobby is {hobby[2]}</h2>;
}

function Developer({ name, tech }) {
  return (
    <h2
      style={{
        color: "red",
        border: "10px solid red",
        borderRadius: "20px",
        padding: "20px",
        backgroundColor: "black",
        color: "white",
        textAlign: "center",
      }}
    >
      i am a developer {name} and my tech is {tech}
    </h2>
  );
}

export default App;

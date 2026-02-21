import "./App.css";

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
      <p>{person.name}</p> 
      <Friends></Friends>
      <Hobby></Hobby>
      <Developer name="karim" tech="react"></Developer>
      <Developer name="rahim" tech="vue"></Developer>
      <Device name={device.name[0]} price={device.price}></Device>
      <Device name={device.name[1]} price={device.price}></Device>
      <Device name={device.name[2]} price={device.price}></Device>
      <TodoList name={todo.name[0]} status={todo.status[0]} priority={todo.priority[0]}></TodoList>
      <TodoList name={todo.name[1]} status={todo.status[1]} priority={todo.priority[1]}></TodoList>
      <TodoList name={todo.name[2]} status={todo.status[2]} priority={todo.priority[2]}></TodoList>
    </>
  );
}

function TodoList({name, status, priority}) {
      return (
        <>
          <h2>
            my todo list is {name} and status is {status} and priority is{" "}
            {priority}
          </h2>
          <h3>{name}</h3>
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

function Friends() {
  const name = ["karim", " hadi"];
  return <h2>hi i am friends {name[0]}</h2>;
}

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

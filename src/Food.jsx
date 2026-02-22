export default function Food({ foodName, time, calories, done }) {
  const food = ["pizza", "burger", "pasta "];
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
      i love {foodName ? foodName :  food[0]}
    and it takes {time} minutes to cook and it has {calories} calories {""}

    {/* is done {done ? "yes" : "no"} */}
     {/* is done {done && "yes" || " no"}
     */}
     {done && <li>Done</li>}
    </h2>

  );
}

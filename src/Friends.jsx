import Friend from "./Friend";

export default function Friends() {
//   const friends = ["karim", "hadi", "rahim"];
  const friends2 = [
    { id: 1, name: "karim", age: 30 },
    { id: 2, name: "hadi", age: 25 },
    { id: 3, name: "rahim", age: 35 },
  ];
  return (
    <>
      {/* {friends.map((friend, index) => (
        <Friend friend={friend} key={index}></Friend>
      ))} */}
      {
        friends2.map((friend) => (
            <Friend friend={friend} key={friend.id}></Friend>
            ))
      }
    </>
  );
}

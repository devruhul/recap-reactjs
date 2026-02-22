export default function Friend({ friend }) {
  const { name, age } = friend;
  return (
    <>
      <h2>
        hi i am friend {name}, age {age}
      </h2>
    </>
  );
}

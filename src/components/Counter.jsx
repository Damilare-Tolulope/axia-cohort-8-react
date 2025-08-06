import { useState } from "react";


const Counter = () => {
    const [count, setCount] = useState(0);
    const [name, setName] = useState("Omolewa");
    const [isVerified, setIsVerified] = useState(true);

    const increaseCount = () => {
        setCount(count + 1);
    }

    const increaseCountByFive = () => {
        setCount(count + 5);
    }

    const changeMyName = () => {
        setName("Jude");
    }

    const toggleVerification = () => {
        setIsVerified(!isVerified);
    }

    // !true - false
    // !false - true

  return (
    <div>
        <p>Status: {isVerified ? "Yes" : "No"}</p>
        <button onClick={toggleVerification}>toggle</button>
        <p>Number of count: {count}</p>
        <button onClick={increaseCount}>Increase</button>
        <button onClick={increaseCountByFive}>Increase by 5</button>
        <p>My name is: {name}</p>
        <button onClick={changeMyName}>Change name</button>
    </div>
  )
}

export default Counter
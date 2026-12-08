import { useRef } from "react";

function Useref() {
  const inputRef = useRef(null);

  function handleFocus() {
    inputRef.current?.focus();
  }

  return (
    <div>
      <h1>UseRef</h1>
      <input ref={inputRef} placeholder="Enter your name" />
      <button onClick={handleFocus}>Focus</button>
    </div>
  );
}

export default Useref;
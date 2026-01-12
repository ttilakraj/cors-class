import React, { useState } from "react";

const InputForm = () => {
  const [name, setName] = useState("");
  const submitHandle = () => {};
  return (
    <div>
      <form>
        <input type="text" />
        <button type="submit" onClick={submitHandle}>
          Submit
        </button>
      </form>
    </div>
  );
};

export default InputForm;

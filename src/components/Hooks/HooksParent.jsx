import { useState } from "react";
import Hooks from "./Hooks";

function HooksParent() {
  const [showHooks, setShowHooks] = useState(true);

  return (
    <div>
      <button onClick={() => setShowHooks(!showHooks)}>
        Toggle Hooks Component
      </button>
      {showHooks && <Hooks />}
    </div>
  );
}

export default HooksParent;
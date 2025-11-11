import { useState } from "react";
import Panel from "./Panel";

function Accordion() {
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <Panel
        title="About sơn"
        isActive={activeIndex === 0}
        onShow={() => setActiveIndex(0)}
      >
        <p>This sơn panel</p>
      </Panel>
      <Panel
        title="About hoang"
        isActive={activeIndex === 1}
        onShow={() => setActiveIndex(1)}
      >
        <p>This is hoang panel. Only one panel can be open at a time.</p>
      </Panel>
    </div>
  );
}

export default Accordion;

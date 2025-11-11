import { useState } from "react";

function Panel({ title, children, isActive, onShow }) {
  return (
    <div style={{ margin: 16, padding: 16, border: '1px solid #aaa', borderRadius: 6, maxWidth: 400 }}>
      <h4>{title}</h4>
      {isActive ? (
        <>
          <div>{children}</div>
        </>
      ) : (
        <button onClick={onShow}>Show</button>
      )}
    </div>
  );
}

export default Panel;

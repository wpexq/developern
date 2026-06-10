import { useState } from "react";
import Desc from "./Desc";

export default function Home() {
  const [color, setColor] = useState("rgb(200, 200, 200)");

  function changeColor() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);

    setColor(`rgb(${r}, ${g}, ${b})`);
  }

  return (
    <div style={styles.container}>
      <div
        style={{
          ...styles.box,
          backgroundColor: color,
        }}
      ></div>
        <h1>박스 배경색 변경</h1>
        <button onClick={changeColor}>색상 변경</button>

      <Desc color={color} />
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "80px",
  },
  box: {
    width: "200px",
    height: "200px",
    margin: "auto",
  },
};
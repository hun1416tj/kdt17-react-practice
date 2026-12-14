import { useState } from "react";
import "./TrafficLight.css";

function TrafficLight() {
  // 상태 및 이벤트 함수 작성
  const [signal, setSignal] = useState("red");

  const handleChangeSignal = () => {
    if (signal === "red") {
      setSignal("yellow");
    } else if (signal === "yellow") {
      setSignal("green");
    } else {
      setSignal("red");
    }
  };

  const handleReset = () => {
    setSignal("red");
  };

  const getMessage = () => {
    if (signal === "red") return "멈추세요!";
    if (signal === "yellow") return "주의하세요!";
    if (signal === "green") return "출발하세요!";
    return "";
  };

  return (
    <main className="traffic-app">
      <h1>TRAFFIC LIGHT</h1>

      <div className="traffic-light">
        <div className={`light red ${signal === "red" ? "active" : ""}`}></div>
        <div
          className={`light yellow ${signal === "yellow" ? "active" : ""}`}
        ></div>
        <div
          className={`light green ${signal === "green" ? "active" : ""}`}
        ></div>
      </div>

      <p className="message">{getMessage()}</p>

      <div className="actions">
        <button type="button" onClick={handleChangeSignal}>
          신호 변경하기
        </button>
        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>
    </main>
  );
}

export default TrafficLight;

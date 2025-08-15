import React from "react";
import { useReducer, useState } from "react";
import bulbOn from "../assets/bulb-on.png";
import bulbOff from "../assets/bulb-off.png";

// brightness constants
const maxBrightness = 10;
const minBrightness = 1;

//
const lightBulbReducer = (state, action) => {
  switch (action.type) {
    case "TOGGLE":
      return {
        ...state,
        isOn: !state.isOn,
        brightness: !state.isOn ? minBrightness : 0,
      };
    case "INCREASE":
      return {
        ...state,
        brightness: Math.min(state.brightness + 1, maxBrightness),
      };
    // min takes the lowest of x & y, and assigns it to z ((ex: const z = Math.min(x, y))
    case "DECREASE":
      return {
        ...state,
        brightness: Math.max(state.brightness - 1, minBrightness),
      };
    // max takes the lowest of x & y, and assigns it to z ((ex: const z = Math.max(x, y))
    default:
      return state;
  }
};
const initialState = {
  isOn: false,
  brightness: 0,
};

// actual lightbulb
function LightBulb() {
  // importing states
  const [state, dispatch] = useReducer(lightBulbReducer, initialState);
  // const [data, setData] = useState()

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "8px",
        margin: "20px",
      }}
    >
      <img src={state.isOn ? bulbOn : bulbOff} alt="bulb" />
      <h2>{state.isOn ? "ON" : "Off"}</h2>
      <button
        onClick={() => dispatch({ type: "INCREASE" })}
        style={{ margin: "5px" }}
        disabled={!state.isOn || state.brightness === maxBrightness}
      >
        +
      </button>
      <button
        onClick={() => dispatch({ type: "DECREASE" })}
        style={{ margin: "5px" }}
        disabled={!state.isOn || state.brightness === minBrightness}
      >
        -
      </button>
      <br />
      <button
        onClick={() => dispatch({ type: "TOGGLE" })}
        style={{ margin: "5px" }}
      >
        {state.isOn ? "Light Off" : "Light On"}
      </button>
      <br />

      <strong>Brightness is ... {state.brightness}</strong>
    </div>
  );
}

export default LightBulb;

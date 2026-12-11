import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";

const name = "Новічков Ніколaй";
const img = {
  name: "https://d2zp5xs5cp8zlg.cloudfront.net/image-79322-800.jpg",
  alt: "cat",
};
const website = { name: "Google", url: "https://www.google.com/" };
const a = 5;
const b = 6;
const colors = ["Red", "Blue", "Green"];

function App() {
  return (
    <>
      <h1>{name}</h1>
      <p>Ласкаво просимо до нашого сайту!</p>
      <img src={img.name} alt={img.alt} />
      <a href={website.url}>{website.name}</a>
      <p>{a + b}</p>
      <ul>
        {colors.map((item) => {
          return <li>{item}</li>;
        })}
      </ul>
    </>
  );
}

export default App;

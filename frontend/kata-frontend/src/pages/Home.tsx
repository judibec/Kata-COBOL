import React from "react";
import Button from "../components/Button";

const Home: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold mb-4">Bienvenido a KataFullStack</h1>
      <Button label="Click Me!" onClick={() => alert("Hola!")}/>
    </div>
  );
};

export default Home;
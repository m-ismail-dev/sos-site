import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/Card";
import Header from "./components/Header";
import { Ambulance, Bomb, FireExtinguisher, Siren } from "lucide-react";

function App() {
  useEffect(function () {
    const getData = async () => {
      const res = await fetch("http://localhost:3000/api/providers");
      console.log(await res.json());
    };

    getData();
  }, []);
  return (
    <div>
      <Header />
      <div className="flex flex-col mt-6 gap-4">
        <Card
          name={"police"}
          tel={999}
          icon={<Siren size={38} className="text-blue-900" />}
        />
        <Card
          name={"Ambulance"}
          tel={333}
          icon={<Ambulance size={38} className="text-red-900" />}
        />
        <Card
          name={"Fire Fighters"}
          tel={666}
          icon={<FireExtinguisher size={38} className="text-blue-900" />}
        />
        <Card
          name={"National Center of Explosion Control"}
          tel={1010}
          icon={<Bomb size={38} className="text-red-600" />}
        />
      </div>
    </div>
  );
}

export default App;

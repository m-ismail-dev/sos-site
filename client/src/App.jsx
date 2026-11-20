import { useEffect, useState } from "react";
import "./App.css";
import Card from "./components/Card";
import Header from "./components/Header";
import { Siren } from "lucide-react";
import { getProviders } from "./api/api";
import axios from "axios";

function App() {
  // const [providers, setProviders] = useState([]);
  // const getData = async () => {
  //   const res = await axios.get("http://localhost:3000/api/providers");
  //   return res;
  // };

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
          name={"police"}
          tel={999}
          icon={<Siren size={38} className="text-blue-900" />}
        />
        <Card
          name={"police"}
          tel={999}
          icon={<Siren size={38} className="text-blue-900" />}
        />
        <Card
          name={"police"}
          tel={999}
          icon={<Siren size={38} className="text-blue-900" />}
        />
      </div>
    </div>
  );
}

export default App;

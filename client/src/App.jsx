import "./App.css";
import Card from "./components/Card";
import Header from "./components/Header";
import { Siren } from "lucide-react";

function App() {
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

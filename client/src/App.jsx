import "./App.css";
import Card from "./components/Card";
import Header from "./components/Header";
import Nav from "./components/Nav";
import { Siren } from "lucide-react";

function App() {
  return (
    <main className="max-w-3xl min-h-screen mx-auto px-2">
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
      <Nav />
    </main>
  );
}

export default App;

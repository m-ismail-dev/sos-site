import {
  AlignJustify,
  Ambulance,
  Bomb,
  FireExtinguisher,
  Siren,
} from "lucide-react";
import Card from "../components/Card";
import Main from "../components/Main";

export default function Catogries() {
  return (
    <Main className="max-w-4xl">
      <div className="bg-red-600 w-full rounded-xl py-4 mt-1 gap-8">
        <div className="flex pl-4 items-center gap-4 mb-4">
          <AlignJustify size={38} color="white" />
          <h2 className="font-semibold text-gray-100 text-3xl">Catogries</h2>
        </div>
        <p className="pl-5 text-gray-50">
          Here you will find all emergancy service providers
        </p>
      </div>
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
    </Main>
  );
}

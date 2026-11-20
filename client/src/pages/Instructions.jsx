import { ListCheck, ListCheckIcon } from "lucide-react";
import Main from "../components/Main";

export default function Instructions() {
  return (
    <Main className="max-w-4xl">
      <div className="bg-red-600 w-full rounded-xl py-4 mt-1 gap-8">
        <div className="flex pl-4 items-center gap-4 mb-4">
          <ListCheckIcon size={38} color="white" />
          <h2 className="font-semibold text-gray-100 text-3xl">Instructions</h2>
        </div>
        <p className="pl-5 text-gray-50">
          Here you will find all instructions related to your emergancy
        </p>
      </div>
    </Main>
  );
}

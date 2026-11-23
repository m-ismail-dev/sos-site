import { Ambulance } from "lucide-react";
import { Link } from "react-router";

export default function Header() {
  return (
    <div className="bg-red-600 text-center rounded-xl py-4 mt-1 gap-8">
      <Link
        to="/catogries"
        className="font-bold text-4xl text-red-600 bg-white inline-block rounded-full px-6 py-10 m-4"
      >
        SOS!
      </Link>
      <div className="flex items-center justify-center gap-4 mb-4">
        <Ambulance size={38} color="white" />
        <h2 className="font-semibold text-gray-100 text-3xl">Emergency Call</h2>
      </div>
    </div>
  );
}

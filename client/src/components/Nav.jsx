import { House, ListCheck, TextAlignJustify } from "lucide-react";
import { Link } from "react-router";

export default function Nav() {
  // const path = useSearchParams();

  // console.log(path);
  return (
    <nav className="my-5 px-4 py-4 bg-white rounded-xl">
      <ul className="flex justify-around">
        <Link
          to="/"
          className="bg-red-500 text-slate-50 rounded-full px-5 py-5 flex items-center gap-2 cursor-pointer"
        >
          <House size={20} />
          <p className="font-bold">Home</p>
        </Link>
        <Link
          to="/catogries"
          className="bg-white text-red-500 rounded-full border border-red-500 px-5 py-5 flex items-center gap-2 cursor-pointer"
        >
          <TextAlignJustify size={20} />
          <p className="font-bold text-gray-900">Catogries</p>
        </Link>
        <Link
          to="/instructions"
          className="bg-white text-red-500 rounded-full border border-red-500 px-5 py-5 flex items-center gap-2 cursor-pointer"
        >
          <ListCheck size={20} />
          <p className="font-bold text-gray-900">Instructions</p>
        </Link>
      </ul>
    </nav>
  );
}

import { Copy, Phone } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";

export default function Card({ name, icon, tel, details = "" }) {
  async function handleCopy(tel) {
    try {
      await navigator.clipboard.writeText(tel);

      toast.success("Copied successfully");
    } catch (err) {
      console.log(err);
    }
  }
  return (
    <div className="w-100 py-4 px-6 flex items-center justify-between bg-gray-200 rounded-xl text-gray-950">
      <div className="flex items-center gap-8">
        {icon}
        <div>
          <h3 className="text-2xl uppercase">{name}</h3>
          <p className="text-2xl font-thin">{tel}</p>
        </div>
      </div>
      <div className="flex items-center gap-8">
        <a
          href={`tel:${tel}`}
          className="bg-green-600 p-3 rounded-2xl text-gray-100"
        >
          <Phone size={25} />
        </a>
        <button onClick={() => handleCopy(tel)} className="text-gray-900">
          <Copy size={25} />
        </button>
      </div>
    </div>
  );
}

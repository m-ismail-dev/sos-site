import { AlignJustify, Siren } from "lucide-react";
import { DynamicIcon } from "lucide-react/dynamic";
import toast from "react-hot-toast";

import Card from "../components/Card";
import Main from "../components/Main";
import { useState, useEffect } from "react";

export default function Catogries() {
  const [categories, setcategories] = useState([]);

  useEffect(function () {
    fetch((import.meta.env.VITE_API_URL || window.location.origin).replace(/\/$/, "") + "/api/categories")
      .then(res => res.json())
      .then(data => setcategories(data.categories))
      .catch(e => { console.error(e); toast.error('Failed to fetch') });
  }, []);

  return (
    <Main className="max-w-4xl">
      <div className="bg-red-600 w-full rounded-xl py-4 mt-1 gap-8">
        <div className="flex pl-4 items-center gap-4 mb-4">
          <AlignJustify size={38} color="white" />
          <h2 className="font-semibold text-gray-100 text-3xl">Catogries</h2>
        </div>
        <p className="pl-5 text-gray-50">
          Here you will find all emergency service providers
        </p>
      </div>
      <div className="flex flex-col mt-6 gap-4" dir='rtl'>
        {categories && categories.filter(category => category.providers.length).map(category => (
          <div key={category.id} className="flex flex-col gap-3">
            <h3 className="text-xl font-bold text-gray-900 border-b-2 border-red-600 pb-2 text-center">
              {category.name}
            </h3>
            {category.providers.map(provider => (
              <Card
                key={provider.id}
                name={provider.name}
                tel={provider.phone}
                icon={<DynamicIcon name={provider.icon} size={38} className="text-blue-900" fallback={() => <Siren />} />}
              />
            ))}
          </div>
        ))}
      </div>
    </Main >
  )
}
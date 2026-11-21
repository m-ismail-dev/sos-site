import { useEffect, useState } from "react";
import { ListCheck, Siren } from "lucide-react";
import { DynamicIcon } from "lucide-react/dynamic";
import Main from "../components/Main";
import Card from "../components/Card";

export default function Instructions() {
  const [categories, setCategories] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const baseUrl = (import.meta.env.VITE_API_URL || window.location.origin).replace(/\/$/, "");
    fetch(`${baseUrl}/api/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data.categories || []));
  }, []);

  return (
    <Main>

      <div className="bg-red-600 w-full rounded-xl py-4 mt-1 gap-8">
        <div className="flex pl-4 items-center gap-4 mb-4">
          <ListCheck size={38} color="white" />
          <h2 className="font-semibold text-gray-100 text-3xl">Instructions</h2>
        </div>
        <p className="pl-5 text-gray-50">
          Here you will find all instructions related to your emergancy
        </p>
      </div>

      <div dir="rtl" className="contents">
        {categories.filter((category) => category.emergencies?.length).map((category) => (
          <section key={category.id} className="flex flex-col gap-3">
            <h3 className="border-b-2 border-red-600 pb-2 text-center text-xl font-bold text-gray-900">
              {category.name}
            </h3>

            {category.emergencies.map((emergency) => {
              const isSelected = selected?.id === emergency.id;
              return (
                <div key={emergency.id} className="overflow-hidden rounded-xl bg-white">
                  <button
                    type="button"
                    onClick={() => setSelected(isSelected ? null : emergency)}
                    className="w-full px-5 py-4 text-right text-xl font-bold text-gray-900"
                  >
                    {emergency.name}
                  </button>

                  {isSelected && (
                    <div className="borbder-t border-gray-100 px-5 py-4">
                      {emergency.providers?.length ? (
                        emergency.providers.map((provider) => (
                          <Card
                            key={provider.id}
                            name={provider.name}
                            tel={provider.phone}
                            icon={<DynamicIcon name={provider.icon} size={38} className="text-blue-900" fallback={() => <Siren />} />}
                          />
                        ))
                      ) : (
                        <p className="text-gray-600">لا توجد خدمات مقدمة.</p>
                      )}
                      {emergency.instructions?.length ? (
                        <ol className="mb-5 flex flex-col gap-3">
                          {emergency.instructions.map((instruction) => (
                            <li key={instruction.id} className="flex gap-3">
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-red-600 font-bold text-white">
                                {instruction.order}
                              </span>
                              <div>
                                <p className="font-semibold text-gray-900">{instruction.summery}</p>
                                {instruction.details && <p className="text-gray-600">{instruction.details}</p>}
                              </div>
                            </li>
                          ))}
                        </ol>
                      ) : (
                        <p className="mb-5 text-gray-600">لا توجد تعليمات متاحة.</p>
                      )}

                    </div>
                  )}
                </div>
              );
            })}
          </section>
        ))}
      </div>
    </Main>
  );
}

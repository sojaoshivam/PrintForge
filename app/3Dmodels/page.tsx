import { getModels } from "@/app/lib/models"
import ModelsGrid from "../components/ModelGrid"
import { ModelsPageProps } from "../types/types"
import Form from "next/form"

export default async function ModelsPage({ searchParams }: ModelsPageProps) {
  const models = await getModels()
  const query = (await searchParams)?.query?.toLowerCase() || ""
  

  const filteredModels = query
    ? models.filter(model =>
      model.name.toLowerCase().includes(query) ||
      model.description.toLowerCase().includes(query)
    ) : models

 

  return (
    <section>
      <Form action="3Dmodels" className="mt-20">
        <input
          type="text"
          name="query"
          placeholder="E.g. dragon"
          autoComplete="off"
          className="w-full py-3 pl-5 pr-5 text-sm placeholder-gray-500 bg-white border border-[#606060] rounded-full focus:border-[#606060] focus:outline-none focus:ring-0 md:text-base"
        />
      </Form>

      <ModelsGrid title="3D Models" models={filteredModels} />
    </section>
  )
}

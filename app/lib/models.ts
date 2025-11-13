import modelsData from "../data/models.json"
import type { GetModelParams, Model } from "../types/types"

export async function getModels({category}: GetModelParams = {}): Promise<Model[]> {

  let filterModel = [...modelsData]
  if(category){
    filterModel = modelsData.filter(
      (model : Model) => model.category === category 
    )
  }
  return filterModel
}

export async function getModelById(id: string | number): Promise<Model> {
  // These functions don't technically need to be async functions,
  // but we're planning for the future when they'll be fetching
  // from a real data source.
  const foundModel = modelsData.find(
    (model: Model) => model.id.toString() === id.toString()
  )
  if (!foundModel) {
    throw new Error(`Model with id ${id} not found`)
  }
  return foundModel
}
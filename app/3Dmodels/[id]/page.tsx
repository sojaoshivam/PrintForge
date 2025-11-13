import type { ModelDetailPageProps } from "@/app/types/types"
import { getModelById } from "@/app/lib/models"


export default async function ModelsDetailsPage({params}: ModelDetailPageProps) {
    const {id} = await params;
    const data = await getModelById(id);
   
    return (
        <div>
            <h1>id wala slug</h1>
        </div>
    )
}
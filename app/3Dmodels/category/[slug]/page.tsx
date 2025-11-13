import { getModels } from "@/app/lib/models"
import ModelsGrid from "@/app/components/ModelGrid"
import { getCategoryBySlug } from "@/app/lib/categories"
import { CategoryPageProps } from "@/app/types/types"

export default async function ModelView({ params }: CategoryPageProps) {
    const { slug } = await params
    const category = await getCategoryBySlug(slug)

    const categoryModel = await getModels({ category: category.slug })

    return (
        <section>
            
            <ModelsGrid title={category.displayName} models={categoryModel} />
        </section>
    )

}
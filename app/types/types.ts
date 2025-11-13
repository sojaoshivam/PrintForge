import type { ReactNode } from "react"

// Data Types
export type Model = {
  id: number
  name: string
  description: string
  likes: number
  image: string
  category: string
  dateAdded: string
}

export type Category = {
    displayName : string;
    slug : string;
}

export type CategoriesData =  {
    categories : Category[]
}

// Page Types

export type ModelLayoutProps = Readonly<{
  children: React.ReactNode;
}>

export type GetModelParams = {
    category?:string
}

export type ModelDetailPageProps = {
    params: Promise<{
        id: string
    }>
}

export type ModelsGridProps = {
    title: string
    models: Model[]
}

// Components Types
export type ModelCardProps = {
    model: Model
}

export type PillProps = {
    children: ReactNode
    className?: string
}

export type CategoryPageProps = {
    params: Promise<{
        slug: string
    }>
}

export type NavLinkProps ={
    href: string
    children : ReactNode
    isActive: boolean
}

export type ModelsPageProps ={
    searchParams :{
        query? : string
    }
}

export type RootLayoutProps = {
    children : ReactNode
}
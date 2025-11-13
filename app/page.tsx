
import Link from "next/link"

export default function Home() {
  return (
    <main >
      <section className="flex items-center justify-between px-6 py-12 mt-40">

        <div className="w-85 text-[#1e1e1e] "  >
          <p className="text-xs mb-10 uppercase">
            Your go-to platform for 3D printing files
          </p>
          <h1 className="text-4xl font-bold mb-5" >
            Discover what’s possible with 3D printing
          </h1>
          <p className="text-sm mb-10">
            Join our community of creators and explore a vast library of user-submitted models.
          </p>
          <Link href="/3Dmodels">
          <button className="font-bold border p-3 transition duration-100 hover:bg-black hover:text-white hover:border-amber-200 uppercase ">
            Browse models
          </button></Link>
        </div>


        <div>
          <img src="/hero.png" width={450} alt="" />
        </div>

      </section>
    </main>
  )
}

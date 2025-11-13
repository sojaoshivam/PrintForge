import React from 'react'
import Image from 'next/image'




const page = () => {
    return (
        <main>
            <section className="flex gap-10 items-center justify-between  py-12 mt-10">
                <div className='w-185'>
                    <Image
                        src="/about.png"
                        width={729}
                        height={729}
                        className='rounded-2xl'
                        alt='about-iamge'
                    />
                </div>
                <div className='w-120 mr-10'>
                    <p className='text-3xl mb-10 font-semibold'>
                        About printforge
                    </p>
                    <h1 className='text-5xl mb-10 font-bold'>
                        Empowering makers worldwide
                    </h1>
                    <p>
                        Founded in 2023, PrintForge has quickly become the go-to platform for 3D printing enthusiasts, makers, and professional designers to share and discover amazing STL files for 3D printing. <br />
                    </p>
                    <p className='mt-8'>
                        Our mission is to foster a vibrant community where creativity meets technology, enabling anyone to bring their ideas to life through 3D printing.
                    </p>
                </div>
            </section>


            <div className='flex py-12 justify-between'>
                <div className='w-70'>
                    <div className='flex items-center gap-3'>
                        <img src="/Stack.svg" height={32} width={32} alt="" />
                        <h2 className='text-xl font-bold'>
                            100K+ Models
                        </h2>
                    </div>
                    <p className='text-xs w-65 mt-4'>
                        Access our vast library of community-created 3D models, from practical tools to artistic creations.
                    </p>
                </div>

                <div className="inline-block h-[100px] min-h-[1em] w-0.5 self-stretch bg-black">
                </div>

                <div className='w-70'>
                    <div className='flex items-center gap-3'>
                        <img src="/GlobeSimple.svg" height={32} width={32} alt="" />
                        <h2 className='text-xl font-bold'>
                            Active Community
                        </h2>
                    </div>
                    <p className='text-xs w-65 mt-4'>
                        Access our vast library of community-created 3D models, from practical tools to artistic creations.
                    </p>

                </div>

                <div className="inline-block h-[100px] min-h-[1em] w-0.5 self-stretch bg-black">
                </div>

                <div className='w-70'>
                    <div className='flex items-center gap-3'>
                        <img src="/Flag.svg" height={32} width={32} alt="" />
                        <h2 className='text-xl font-bold'>
                            Free to Use
                        </h2>

                    </div>
                    <p className='text-xs mt-4'>
                        Access our vast library of community-created 3D models, from practical tools to artistic creations.
                    </p>
                </div>
            </div>

            <section className='flex flex-col px-30 py-12 justify-center items-center'>
                <div className='w-150'>
                    <h1 className='text-4xl font-bold'>
                        Our Vision
                    </h1>
                    <p className='mt-4 font-semibold'>
                        At PrintForge, we believe that 3D printing is revolutionizing the way we create, prototype, and manufacture. Our platform serves as a bridge between designers and makers, enabling the sharing of knowledge and creativity that pushes the boundaries of what's possible with 3D printing.
                    </p>
                    <hr
                        className="my-6 h-px border-t-0 bg-transparent bg-linear-to-r from-transparent via-gray-800 to-transparent opacity-50 " />
                    <p className=' font-semibold'>
                        Whether you're a hobbyist looking for your next weekend project, an educator seeking teaching materials, or a professional designer wanting to share your creations, PrintForge provides the tools and community to support your journey in 3D printing.
                    </p>
                </div>
            </section>
        </main>
    )
}

export default page

'use client';
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { products, categories } from "@/app/data/product";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";


export default function FeaturedProducts() {


   const [api, setApi] = useState<CarouselApi | null>(null);

    const [featuredProducts, setFeaturedProducts] = useState(products.filter(product => product.isFeatured));

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        if (!api) return;

        setCurrentIndex(api.selectedScrollSnap() + 1);

        api.on("select", () => {
            setCurrentIndex(api.selectedScrollSnap() + 1);  
        })

        
    }, [api]);
    console.log(products)
 
    return(
        <section className="bg-primary py-20 relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <span className="text-2xl font-medium text-white">Products</span>
                <h2 className="text-7xl md:text-6xl sm:text-5xl font-extrabold text-white mb-8">Our Featured Curation</h2>
            
                <div className="relative flex flex-col items-end top-0 right-[200px] text-white text-lg font-medium">
                      <h3 className="rotate-[-15deg] text-2xl">This is 100% handmade</h3>
                    <img src="/images/arrow.png" alt="Arrow" className="w-30 h-30 relative -top-5 right-5"/>
                </div>

            </div>

        
            <Carousel className="w-[90%] mx-auto"  setApi={setApi} orientation="horizontal" opts={{loop: true}}>

                <CarouselContent>
                    { featuredProducts.map((product, index) => (
                        <CarouselItem key={product.id} className={cn("size-full w-full flex-shrink-0 flex items-center justify-center")}>
                           {/* Decorative Blob Shape */}
                           <div
                                className = {cn (
                                    "absolute rounded-full bg-white/30 blur-2xl transition-all duration-500 -z-10",
                                {
                                       "w-75 h-90 opacity-100 scale-100": index === currentIndex - 1,
                                        "w-72 h-72 opacity-20 scale-100": index !== currentIndex - 1
                                    }
                                )}
                                >
                           </div>
                           
                            <div className="w-full max-w-3xl flex gap-4 flex-col items-center justify-center">
                                
                                <img src={product.imageUrl} alt={product.name} className={cn (
                                    "size-[500px] w-full h-auto mb-[-100px] object-cover transition-transform duration-300 ease-in-out",
                                    { 
                                        "scale-100": index === currentIndex - 1,
                                        "scale-60 opacity-70": index !== currentIndex - 1
                                    }
                                )} />
                                
                                <h3 className= {cn("font-semibold text-center text-white", 
                                    { 
                                        "text-4xl": index === currentIndex - 1,
                                        "text-2xl opacity-70": index !== currentIndex - 1
                                    }
                                )} >{product.name}</h3>
                                <p className={cn ("text-lg text-white text-center mb-4",
                                    { "hidden": index !== currentIndex - 1}
                                )}>{product.description}</p>
                                {
                                   index === currentIndex - 1 && (
                                <button className={cn("bg-white text-primary font-semibold py-2 px-4 rounded-md transition-transform duration-300 ease-in-out",
                                    {   "scale-100": index === currentIndex - 1,
                                        "scale-90 opacity-50": index !== currentIndex - 1
                                    }
                                )}><a href={`/products/${product.slug}`} className="text-primary no-underline">View Product</a></button>
                            )}
                            </div>
                        </CarouselItem>
                    ))}            
                </CarouselContent>
                
                {/*Carousel Next and Prev Indicators */}
                    <div className="">
                    <CarouselPrevious className="cursor-pointer h-14 w-14" variant="default" size="icon-lg"> 
                       <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                        </svg>
                    </CarouselPrevious>

                    <CarouselNext className="cursor-pointer h-14 w-14" variant="default" size="icon-lg">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                        </svg>
                    </CarouselNext>
                    </div>

                   {/* Carousel Indicators */}
                   <span className="flex items-center justify-center text-white text-lg font-medium mt-4">
                     {currentIndex + 1} / {featuredProducts.length}
                   </span>

            </Carousel>

          
        </section>


    );
}

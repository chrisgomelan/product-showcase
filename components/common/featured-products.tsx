
'use client';
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { products, categories } from "@/app/data/product";
import { ArrowRight, ArrowLeft } from "lucide-react";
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


    // Handlers for Next and Previous buttons
    const handleNext = useCallback(() => {
        if (!api) return;
        api.scrollNext();
    }, [api]);

    const handlePrev = useCallback(() => {
        if (!api) return;
        api.scrollPrev();
    }, [api]);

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
                                <button className={cn("bg-white cursor-pointer text-primary font-semibold py-2 px-4 rounded-md transition-transform duration-300 ease-in-out",
                                    {   "scale-100": index === currentIndex - 1,
                                        "scale-90 opacity-50": index !== currentIndex - 1
                                    }
                                )}><a href={`/products/${product.slug}`} className="text-primary no-underline">View Product</a></button>
                            )}
                            </div>
                        </CarouselItem>
                    ))}            
                </CarouselContent>
                
                
               <img src="/images/arrow.webp" alt="Previous" className="absolute rotate-180 hover:scale-110 h-20 w-16 top-1/2 -left-10 transform -translate-y-1/2 text-white cursor-pointer z-10" onClick={handlePrev}/>
               <img src="/images/arrow.webp" alt="Next" className="absolute hover:scale-110  h-20 w-16 top-1/2 -right-10 transform -translate-y-1/2 text-white cursor-pointer z-10" onClick={handleNext}/>
                    

                   {/* Carousel Indicators */}
                   <span className="flex items-center justify-center text-white text-lg font-medium mt-4">
                     {currentIndex + 1} / {featuredProducts.length}
                   </span>

            </Carousel>

          
        </section>


    );
}

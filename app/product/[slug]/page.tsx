import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/app/data/product";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger }from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
export default async function ProductPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const product = products.find((product) => product.slug === slug);
    
    if (!product) {
        notFound();
    }

    return (
        <main className="flex flex-col w-full items-center min-h-screen bg-surface text-primary">
            <Link href="/" className="text-primary mt-[2rem] mb-[4rem] outline-none uppercase tracking-widest font-extrabold hover:text-primary-hover transition duration-300 mt-4">Back to Products</Link>
            <div className="flex w-full gap-[4rem] max-w-[90%] p-4">
                {/* Product details */}
                <div className="flex flex-col gap-[4rem] mt-[4rem] w-full">
                    <h1 className="text-6xl font-bold uppercase">{product?.name}</h1>
                    <h2 className="text-4xl md:text-5xl font-semibold">₱{product?.price.toFixed(2)}</h2>
                    <p className="text-lg md:text-xl">{product?.description}</p>
                    <Button variant="default" className="w-[200px] py-6 cursor-pointer">Inquire About This Piece</Button>
                </div>

                <div className="relative flex flex-col gap-4 items-center justify-center -mt-[4rem] w-full">
                    <img src={product.imageUrl} alt={product?.name} className="w-full max-w-md " />
                </div>

                <div className="flex flex-col gap-4 w-full h-full mt-[6rem]">
                    <Accordion type="single" collapsible className="w-full h-full flex flex-col gap-4">
                        <AccordionItem value="item-1" className="w-full h-full">
                            <AccordionTrigger className="text-lg font-semibold cursor-pointer outline-none">The Design Story</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-2 w-full h-full">
                                <p>{product?.designStory}</p>
                            </AccordionContent>
                        </AccordionItem>
                        <AccordionItem value="item-2" className="w-full h-full">
                            <AccordionTrigger className="text-lg font-semibold cursor-pointer outline-none">Craftmanship and Materials</AccordionTrigger>
                            <AccordionContent className="flex flex-col w-full h-full">
                                <p>{product?.details?.dimensions}</p>
                                <p>{product?.details?.materials}</p>
                                <p>{product?.details?.careInstructions}</p>
                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>
                </div>
            </div>
        </main>
    )

}
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "@/app/data/product";


export default async function ProductPage({ params }: { params: { slug: string } }) {
    const { slug } = await params;
    const product = products.find((product) => product.slug === slug);

    if (!product) {
        notFound();
    }

    return (
        <main className="w-full h-full bg-gray-100s flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8">
            <Link href="/   " className="text-primary text-lg font-medium mb-4 inline-block">Back to Products</Link>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/2">
                    <img src={product?.imageUrl} alt={product?.name} className="w-full h-auto rounded-lg" />
                </div>
            </div>
        </main>
    )

}
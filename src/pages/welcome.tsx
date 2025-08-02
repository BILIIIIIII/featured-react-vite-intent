import { toast } from "sonner";
import { useEffect } from "react";
import { Toast } from "@/shared/ui/toast";
import Hero from "@/features/welcome/components/Hero";
import useProducts from "@/features/product/hooks/useProducts";
// import ProductList from "@/features/product/components/productList";
import { ProductError } from "@/features/product/components/ProductError";
import { ProductLoading } from "@/features/product/components/ProductLoading";

export default function WelcomePage() {
  const {
    // products,
    isError,
    error,
    isPending,
  } = useProducts({});

  useEffect(() => {
    if (isError) {
      toast.error(error?.message || "Failed to fetch products.");
    }
  }, [isError, error]);

  const mainContent = isPending ? (
    <ProductLoading />
  ) : isError ? (
    <ProductError message={error?.message || "An unknown error occurred."} />
  ) : (
    <article
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3
      gap-2 pb-4"
    >
      {/* <ProductList data={products} /> */}
    </article>
  );

  return (
    <div className="min-h-screen flex flex-col">
      <main className="max-w-[1000px] m-auto overflow-hidden p-4  my-18 sm:my-30">
        <section className="container mx-auto h-full flex flex-col justify-center">
          <Hero />
        </section>

        {mainContent}
      </main>
      <Toast />
    </div>
  );
}

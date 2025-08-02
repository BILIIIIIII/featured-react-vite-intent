import { Card } from "@/shared/ui/card";
import { type Product } from "../types/product";

interface ProductListProps {
  data: Product[];
  variant?: "compact" | "spacy";
}

const ProductList = ({ data }: ProductListProps) => {
  return (
    <>
      {data.map((item) => {
        return (
          <Card
            key={item.id}
            className="bg-white rounded-3xl border p-0 m-0 gap-0 border-slate-200 hover:shadow-xl hover:shadow-slate-300 cursor-pointer transition duration-300 ease-in"
          >
            <div className="flex justify-between items-center py-2 px-4">
              <h3 className="text-md font-semibold">{item.name}</h3>
            </div>
            <div className="h-48 pb-1 px-1 overflow-hidden">
              <img
                src="/webp/placeholder.webp"
                alt={`Chart for ${item.name}`}
                className="w-full h-full object-cover rounded-[18px] "
              />
            </div>
          </Card>
        );
      })}
    </>
  );
};

export default ProductList;

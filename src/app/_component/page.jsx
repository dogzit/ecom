import { Button } from "@/components/ui/button";

const Product = ({ ProductUrl, category, price, title }) => {
  return (
    <div className="flex justify-center  h-100% w-full items-center text-center">
      <div className="w-fit flex flex-col">
        <img
          src={ProductUrl}
          className="w-[300px] h-[300px] object-contain mb-2 transform scale-100 hover:scale-125 transition-transform duration-300 ease-in-out"
        />

        <h1 className="text-[20px] font-medium  mt-10">{title}</h1>
        <div className="text-[15px] font-medium  text-gray-400 mt-5">
          {category}
        </div>
        <div className="text-[20px] font-medium mt-2">
          <div className="flex gap-25 mt-10">
            <b>${price}</b>
            <Button variant="outline" className="hover:cursor-pointer">
              View Details
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;

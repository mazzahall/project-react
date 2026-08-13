import { Fragment } from "react";
import { Button } from "./ui/button";

function FoodCard({ name, price, description, onAddToCart }) {
  return (
    <Fragment>
      <div className="w-72 rounded-xl border bg-white p-5 shadow-sm">
        <h2 className="text-xl font-bold">{name}</h2>

        <p className="mt-2 text-sm text-gray-500">
          {description}
        </p>

        <p className="mt-4 font-semibold">
          Rp{price.toLocaleString("id-ID")}
        </p>

        <Button
          className="mt-4 w-full"
          onClick={onAddToCart}
        >
          Tambah ke Keranjang
        </Button>
      </div>
    </Fragment>
  );
}

export default FoodCard;
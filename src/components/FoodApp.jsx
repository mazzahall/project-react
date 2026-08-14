import { useState, useEffect } from "react";
import FoodCard from "./FoodCard";
import foods from "../data/foods";
import { toast, Toaster } from "./ui/toast";

function FoodApp() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Semua");
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const filteredFoods = [];

  for (let i = 0; i < foods.length; i++) {
    const food = foods[i];

    const matchSearch = food.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "Semua" || food.category === category;

    if (matchSearch && matchCategory) {
      filteredFoods.push(food);
    }
  }

  const addToCart = (food) => {
    setCart((currentCart) => [...currentCart, food]);

    toast.add({
      title: "Berhasil!",
      description: `${food.name} ditambahkan ke keranjang.`,
      type: "success",
    });
  };

  let totalPrice = 0;

  for (let i = 0; i < cart.length; i++) {
    totalPrice += cart[i].price;
  }

  return (
    <>
      <Toaster />

      <div className="min-h-screen bg-gray-100 p-10">
        <h1 className="mb-8 text-center text-3xl font-bold">
          FoodHub
        </h1>

        <p className="mb-6 text-center text-gray-600">
          Keranjang: {cart.length} item
        </p>

        <div className="mx-auto mb-8 max-w-md">
          <input
            type="text"
            placeholder="Cari makanan..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div className="mb-8 flex justify-center gap-3">
          <button
            onClick={() => setCategory("Semua")}
            className={`rounded-lg px-4 py-2 ${
              category === "Semua"
                ? "bg-black text-white"
                : "border bg-white text-black"
            }`}
          >
            Semua
          </button>

          <button
            onClick={() => setCategory("Makanan")}
            className={`rounded-lg px-4 py-2 ${
              category === "Makanan"
                ? "bg-black text-white"
                : "border bg-white text-black"
            }`}
          >
            Makanan
          </button>

          <button
            onClick={() => setCategory("Minuman")}
            className={`rounded-lg px-4 py-2 ${
              category === "Minuman"
                ? "bg-black text-white"
                : "border bg-white text-black"
            }`}
          >
            Minuman
          </button>

          <button
            onClick={() => setCategory("Dessert")}
            className={`rounded-lg px-4 py-2 ${
              category === "Dessert"
                ? "bg-black text-white"
                : "border bg-white text-black"
            }`}
          >
            Dessert
          </button>
        </div>

        <div className="mx-auto mb-8 max-w-3xl rounded-xl border bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold">
            Keranjang
          </h2>

          {cart.length === 0 ? (
            <p className="text-gray-500">
              Keranjang masih kosong.
            </p>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((food, index) => (
                  <div
                    key={`${food.id}-${index}`}
                    className="flex items-center justify-between border-b pb-3"
                  >
                    <div>
                      <p className="font-medium">
                        {food.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        Rp{food.price.toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 flex justify-between font-bold">
                <span>Total</span>

                <span>
                  Rp{totalPrice.toLocaleString("id-ID")}
                </span>
              </div>
            </>
          )}
        </div>

        {loading ? (
          <p className="text-center text-gray-500">
            Loading menu...
          </p>
        ) : filteredFoods.length === 0 ? (
          <p className="text-center text-gray-500">
            Makanan tidak ditemukan.
          </p>
        ) : (
          <div className="flex flex-wrap justify-center gap-5">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                name={food.name}
                price={food.price}
                description={food.description}
                onAddToCart={() => addToCart(food)}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default FoodApp;
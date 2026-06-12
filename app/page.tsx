"use client";

import { useState } from "react";

export default function Home() {
  const [cart, setCart] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);

  const products = [
    {
      name: "Mysore Pak",
      price: 250,
      image: "/images/mysore-pak.jpg",
    },
    {
      name: "Laddu",
      price: 220,
      image: "/images/laddu.jpg",
    },
    {
      name: "Jangiri",
      price: 260,
      image: "/images/jangiri.jpg",
    },
    {
      name: "Kaju Katli",
      price: 650,
      image: "/images/kaju-katli.jpg",
    },
  ];

  const addToCart = (product: any) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (index: number) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <main className="min-h-screen bg-[#FFF8F0] text-black">

      {/* Navbar */}
      <nav className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-5 flex justify-between items-center">

          <h1 className="text-2xl font-bold">
            🍬 VJV SWEETS & BAKERY
          </h1>

          <div className="hidden md:flex gap-8 font-medium">
            <a href="#">Home</a>
            <a href="#">Sweets</a>
            <a href="#">Cakes</a>
            <a href="#">Bakery</a>
            <a href="#">Contact</a>
          </div>

          <button
            onClick={() => setShowCart(true)}
            className="bg-black text-white px-5 py-2 rounded-full"
          >
            🛒 Cart ({cart.length})
          </button>

        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-center">

          <div>
            <p className="text-orange-600 font-bold tracking-widest mb-4">
              PREMIUM SWEETS FROM TUTICORIN
            </p>

            <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">
              Fresh Sweets.
              <br />
              Freshly Made.
            </h1>

            <p className="text-gray-600 text-xl mt-6 mb-8">
              Premium sweets, cakes and bakery products delivered across Tamil Nadu.
            </p>

            <div className="flex gap-4">
              <a
                href="https://wa.me/919363510329?text=Hello%20VJV%20Sweets,%20I%20want%20to%20place%20an%20order."
                target="_blank"
                className="bg-green-600 text-white px-8 py-4 rounded-full"
              >
                WhatsApp Order
              </a>

              <button className="border px-8 py-4 rounded-full">
                View Menu
              </button>
            </div>
          </div>

          <div>
            <img
              src="/images/hero.jpg"
              alt="VJV Sweets"
              className="rounded-3xl shadow-2xl w-full"
            />
          </div>

        </div>
      </section>

      {/* Products */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">

          <h2 className="text-5xl font-bold text-center mb-14">
            Best Sellers
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            {products.map((item) => (
              <div
                key={item.name}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:-translate-y-2 transition"
              >
                <div className="overflow-hidden h-60">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-110 transition duration-500"
                  />
                </div>

                <div className="p-6">

                  <div className="inline-block bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full mb-3">
                    BEST SELLER
                  </div>

                  <h3 className="text-xl font-bold">
                    {item.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    ₹{item.price}/kg
                  </p>

                  <div className="text-yellow-500 mt-2">
                    ⭐⭐⭐⭐⭐
                  </div>

                  <button
                    onClick={() => addToCart(item)}
                    className="w-full mt-4 bg-black text-white py-3 rounded-full"
                  >
                    Add to Cart
                  </button>

                  <a
                    href={`https://wa.me/919363510329?text=Hello%20VJV%20Sweets,%20I%20want%20to%20order%20${item.name}`}
                    target="_blank"
                    className="block text-center w-full mt-3 bg-green-600 text-white py-3 rounded-full"
                  >
                    WhatsApp Order
                  </a>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-4xl font-bold text-center mb-12">
            Why Choose VJV?
          </h2>

          <div className="grid md:grid-cols-4 gap-8">

            <div className="bg-gray-50 rounded-3xl p-8 text-center shadow">
              🍬
              <h3 className="font-bold mt-4">Fresh Daily</h3>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 text-center shadow">
              🚚
              <h3 className="font-bold mt-4">Fast Delivery</h3>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 text-center shadow">
              ⭐
              <h3 className="font-bold mt-4">Premium Quality</h3>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 text-center shadow">
              🔒
              <h3 className="font-bold mt-4">Secure Payments</h3>
            </div>

          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="text-center">
          <h3 className="text-3xl font-bold">
            VJV SWEETS & BAKERY
          </h3>

          <p className="mt-3">
            Tuticorin, Tamil Nadu
          </p>

          <p className="mt-2">
            📞 9363510329
          </p>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <a
        href="https://wa.me/919363510329"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-600 text-white px-5 py-4 rounded-full shadow-2xl z-50"
      >
        WhatsApp
      </a>

      {/* Cart Drawer */}
      {showCart && (
        <div className="fixed inset-0 bg-black/40 z-50">

          <div className="absolute right-0 top-0 h-full w-[400px] bg-white p-6 overflow-y-auto">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                Shopping Cart
              </h2>

              <button onClick={() => setShowCart(false)}>
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <p>Cart is empty.</p>
            ) : (
              <>
                {cart.map((item, index) => (
                  <div
                    key={index}
                    className="border-b py-4 flex justify-between"
                  >
                    <div>
                      <h3 className="font-bold">
                        {item.name}
                      </h3>

                      <p>₹{item.price}</p>
                    </div>

                    <button
                      onClick={() => removeFromCart(index)}
                      className="text-red-500"
                    >
                      Remove
                    </button>
                  </div>
                ))}

                <div className="mt-6">
                  <h3 className="text-xl font-bold">
                    Total: ₹{total}
                  </h3>

                  <a
                    href="https://wa.me/919363510329?text=Hello%20VJV%20Sweets,%20I%20would%20like%20to%20checkout%20my%20cart."
                    target="_blank"
                    className="block text-center w-full mt-4 bg-green-600 text-white py-3 rounded-full"
                  >
                    Checkout on WhatsApp
                  </a>
                </div>
              </>
            )}

          </div>
        </div>
      )}

    </main>
  );
}
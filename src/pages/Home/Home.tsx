import React from "react";

// Define a type for your product data
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
}

// Define a type for your store data
interface Store {
  id: string;
  name: string;
  logoUrl: string;
  description: string;
}

// Dummy data for products
const DUMMY_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "MU Hoodie",
    description:
      "Comfortable and stylish hoodie with the Metropolitan University logo.",
    price: 1500,
    imageUrl: "https://placehold.co/400x400/E8D5F6/8B5CF6?text=MU+Hoodie",
  },
  {
    id: "p2",
    name: "College Tote Bag",
    description:
      "A durable and spacious tote bag for all your books and essentials.",
    price: 800,
    imageUrl: "https://placehold.co/400x400/D5E8F6/3B82F6?text=Tote+Bag",
  },
  {
    id: "p3",
    name: "MU Mug",
    description: "Start your day right with a coffee in this official MU mug.",
    price: 350,
    imageUrl: "https://placehold.co/400x400/F6D5D5/EF4444?text=MU+Mug",
  },
  {
    id: "p4",
    name: "Study Planner",
    description:
      "Keep track of your assignments and schedule with this academic planner.",
    price: 250,
    imageUrl: "https://placehold.co/400x400/E5F6D5/22C55E?text=Planner",
  },
];

// Dummy data for stores
const DUMMY_STORES: Store[] = [
  {
    id: "s1",
    name: "MU Bookstore",
    logoUrl: "https://placehold.co/100x100/D5E8F6/3B82F6?text=Bookstore",
    description: "The official campus bookstore for all your academic needs.",
  },
  {
    id: "s2",
    name: "Cafeteria & Snacks",
    logoUrl: "https://placehold.co/100x100/F6D5D5/EF4444?text=Cafeteria",
    description: "Fresh meals, snacks, and beverages delivered to your class.",
  },
  {
    id: "s3",
    name: "Sports & Gear",
    logoUrl: "https://placehold.co/100x100/E5F6D5/22C55E?text=Sports",
    description:
      "Find official sports uniforms, equipment, and fan merchandise.",
  },
];

const Home: React.FC = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative w-full overflow-hidden bg-gradient-to-br from-blue-900 via-purple-700 to-red-500 py-20 px-4 text-white">
        <div className="container mx-auto max-w-6xl text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight">
            Order from MU Stores
            <br />
            Delivered to You, On Campus
          </h1>
          <p className="mt-4 text-sm sm:text-base max-w-2xl mx-auto font-light opacity-90">
            Conveniently order books, gear, and supplies from all on-campus
            stores and get them delivered to your classroom or dorm.
          </p>
        </div>
      </div>

      {/* Popular Products Section */}
      <div className="container mx-auto max-w-6xl p-4 mt-8">
        <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
          Popular Products
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {DUMMY_PRODUCTS.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-200"
            >
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {product.name}
                </h3>
                <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                  {product.description}
                </p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-lg font-bold text-blue-900">
                    ৳{product.price}
                  </span>
                  <button className="bg-blue-900 text-white text-sm py-2 px-4 rounded-lg hover:bg-blue-900 transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Featured Stores Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto max-w-6xl p-4">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">
            Explore Our Featured Stores
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {DUMMY_STORES.map((store) => (
              <div
                key={store.id}
                className="bg-gray-100 p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col items-center text-center"
              >
                <img
                  src={store.logoUrl}
                  alt={store.name}
                  className="w-24 h-24 object-contain rounded-full mb-4 border-2 border-blue-900"
                />
                <h3 className="text-xl font-semibold text-gray-800">
                  {store.name}
                </h3>
                <p className="mt-2 text-sm text-gray-600">
                  {store.description}
                </p>
                <a
                  href={`/store/${store.id}`}
                  className="mt-4 text-blue-900 font-medium hover:underline"
                >
                  View Store &rarr;
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About MUHub Section */}
      <div className="bg-gray-50 py-12">
        <div className="container mx-auto max-w-6xl p-4">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              What is MUHub?
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              MUHub is the all-in-one platform for Metropolitan University
              students. We connect you with all on-campus stores, allowing you
              to order multiple products from different vendors in a single
              checkout. Your orders are then delivered directly to your location
              on campus, saving you time and effort.
            </p>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-gradient-to-r from-blue-900 to-red-600 py-16 text-white text-center">
        <div className="container mx-auto max-w-6xl p-4">
          <h2 className="text-3xl font-bold">Want to Start Your Own Store?</h2>
          <p className="mt-4 text-lg max-w-2xl mx-auto opacity-90">
            Sign up now to add your store and star selling to student on campus
            faster.
          </p>
          <a
            href="/signup"
            className="mt-6 inline-block bg-white text-blue-900 font-semibold py-3 px-8 rounded-full shadow-lg hover:bg-gray-200 transition-colors"
          >
            Join As Seller
          </a>
        </div>
      </div>
    </div>
  );
};

export default Home;

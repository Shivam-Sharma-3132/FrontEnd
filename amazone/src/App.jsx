import { FaSearch, FaShoppingCart, FaBars, FaMapMarkerAlt } from "react-icons/fa";

export default function AmazonUI() {
  return (
    <div className="bg-gray-200 min-h-screen">

      {/* NAVBAR */}
      <div className="bg-[#0f1111] text-white px-4 py-2 flex items-center justify-between">
        <div className="text-xl font-bold cursor-pointer">amazon</div>

        <div className="hidden md:block cursor-pointer">
          <p className="text-xs">Deliver to</p>
          <div className="flex items-center gap-1 font-semibold">
            <FaMapMarkerAlt /> India
          </div>
        </div>

        {/* SEARCH */}
        <div className="flex flex-1 mx-4 max-w-3xl border-2 border-orange-400 rounded overflow-hidden">
          <select className="bg-gray-200 text-black px-2 text-sm">
            <option>All</option>
          </select>

          <input
            type="text"
            placeholder="Search Amazon"
            className="flex-1 px-3 py-2 bg-white text-black outline-none"
          />

          <button className="bg-orange-400 px-4 hover:bg-orange-500">
            <FaSearch />
          </button>
        </div>

        <div className="flex items-center gap-6 text-sm">
          <div className="cursor-pointer">
            <p>Hello, Sign in</p>
            <p className="font-bold">Account & Lists</p>
          </div>

          <div className="cursor-pointer">
            <p>Returns</p>
            <p className="font-bold">& Orders</p>
          </div>

          <div className="flex items-center gap-1 cursor-pointer">
            <FaShoppingCart /> Cart
          </div>
        </div>
      </div>

      {/* SECOND NAV */}
      <div className="bg-[#232f3e] text-white flex items-center gap-6 px-4 py-2 text-sm">
        <div className="flex items-center gap-1 cursor-pointer">
          <FaBars /> All
        </div>
        <p className="hover:underline cursor-pointer">Today's Deals</p>
        <p className="hover:underline cursor-pointer">Registry</p>
        <p className="hover:underline cursor-pointer">Prime Video</p>
        <p className="hover:underline cursor-pointer">Gift Cards</p>
        <p className="hover:underline cursor-pointer">Customer Service</p>
        <p className="hover:underline cursor-pointer">Sell</p>

        <p className="ml-auto hover:underline cursor-pointer">
          Shop deals in Electronics
        </p>
      </div>

      {/* HERO */}
      <div className="bg-gradient-to-r from-blue-200 to-pink-200 py-20 text-center">
        <h1 className="text-5xl font-semibold">Shop Amazon Devices</h1>
        <h1 className="text-5xl font-semibold mt-2">with Alexa</h1>
        <p className="text-xl mt-3 text-gray-700">alexa</p>
      </div>

      {/* MESSAGE */}
      <div className="bg-white text-center text-sm py-2">
        You are on amazon.com. You can also shop on Amazon India for millions of
        products with fast local delivery.
        <span className="text-blue-600 cursor-pointer ml-1">
          Click here to go to amazon.in
        </span>
      </div>

      {/* PRODUCT GRID (MANUAL) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">

        {/* CARD 1 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Get your game on</h2>
          <img src="https://images.unsplash.com/photo-1614179924047-e1ab49a0a0cf?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z2FtaW5nJTIwc2V0dXB8ZW58MHx8MHx8fDA%3D" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Save on gifts for Dad</h2>
          <img src="https://cdn.thewirecutter.com/wp-content/media/2025/11/GIFTS-PEOPLE-WHO-HAVE-EVERYTHING-2048px-0803-2x1-1.jpg?auto=webp&quality=75&crop=1.91:1&width=1200" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Cover Me</h2>
          <img src="https://www.onezeros.in/cdn/shop/collections/blue-phone-case-and-eyeglasses-on-wooden-table_3.jpg?v=1721571788&width=1500" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 4 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Wireless Headphones</h2>
          <img src="https://rukminim2.flixcart.com/image/480/640/xif0q/earphone-cable-organizer/i/c/j/p9-wireless-headphone-for-man-woman-soft-sound-ancestors-original-imagx9rc5phw6e4r.jpeg?q=90" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 5 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Perfume</h2>
          <img src="https://assets.myntassets.com/h_1440,q_75,w_1080/v1/assets/images/2025/AUGUST/10/BN3Ld7qi_785eb915f4b242c283305b0a5db1c690.jpg" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 6 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Furniture</h2>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQgXSXcXX9N2IEyyrxyOVt2ac3iXKHgSgzzQQ&s" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 7 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Beauty product</h2>
          <img src="https://img.freepik.com/free-photo/cosmetic-male-beauty-products-with-display_23-2150435210.jpg?semt=ais_hybrid&w=740&q=80" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

        {/* CARD 8 */}
        <div className="bg-white p-4 rounded shadow hover:shadow-lg cursor-pointer">
          <h2 className="font-semibold mb-2">Sports shoes</h2>
          <img src="https://redtape.com/cdn/shop/files/RSO3783_8_jpg_d419433a-ce38-4b05-9ece-9a442af3767d.jpg?v=1755860965" className="w-full h-40 object-cover mb-2"/>
          <p className="text-blue-600 text-sm hover:underline">See more</p>
        </div>

      </div>

      {/* FOOTER */}
      <div className="bg-[#232f3e] text-white mt-6">

        <div className="text-center py-3 border-b border-gray-600 cursor-pointer hover:bg-gray-700">
          Back to Top
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 px-10 py-8 text-sm">

          <div>
            <h3 className="font-bold mb-2">Get to Know Us</h3>
            <p>Careers</p>
            <p>Blog</p>
            <p>About Amazon</p>
            <p>Investor Relations</p>
            <p>Amazon Devices</p>
            <p>Amazon Science</p>
          </div>

          <div>
            <h3 className="font-bold mb-2">Make Money with Us</h3>
            <p>Sell products on Amazon</p>
            <p>Sell on Amazon Business</p>
            <p>Sell apps on Amazon</p>
            <p>Become an Affiliate</p>
            <p>Advertise Your Products</p>
          </div>

          <div>
            <h3 className="font-bold mb-2">Amazon Payment Products</h3>
            <p>Amazon Business Card</p>
            <p>Shop with Points</p>
            <p>Reload Your Balance</p>
            <p>Amazon Currency Converter</p>
          </div>

          <div>
            <h3 className="font-bold mb-2">Let Us Help You</h3>
            <p>Your Account</p>
            <p>Your Orders</p>
            <p>Shipping Rates & Policies</p>
            <p>Returns & Replacements</p>
            <p>Help</p>
          </div>

        </div>

        <div className="bg-[#131a22] text-center text-xs py-4">
          <p>Conditions of Use | Privacy Notice | Your Ads Privacy Choices</p>
          <p className="mt-1">
            © 1996-2025, Amazon.com, Inc. or its affiliates
          </p>
        </div>

      </div>
    </div>
  );
}
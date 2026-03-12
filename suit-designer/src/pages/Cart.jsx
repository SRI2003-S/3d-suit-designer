import { useLocation } from "react-router-dom"
import { useState } from "react"

export default function Cart() {

  const location = useLocation()
  const price = location.state?.price || 0

  const [size, setSize] = useState("M")

const sizePrice = {
  S: 0,
  M: 100,
  L: 200,
  XL: 300,
  XXL: 400,
  XXXL: 500
}
const finalPrice = price + sizePrice[size]

  return (
    <div className="h-screen w-screen bg-gray-950 flex items-center justify-center">

      <div className="bg-gray-900 p-8 rounded-xl w-96 text-white shadow-xl">

        <h1 className="text-2xl font-bold mb-6">CheckOut</h1>
        
        <p className="mb-4 text-gray-300">
        Suit Price: <span className="font-bold">₹{finalPrice}</span>
        </p>
        <label className="block text-sm mb-2 text-gray-400">
          Select Size
        </label>

        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          className="w-full mb-6 p-2 rounded bg-gray-800 border border-gray-600"
        >
          <option>S</option>
          <option>M</option>
          <option>L</option>
          <option>XL</option>
          <option>XXL</option>
          <option>XXXL</option>
        </select>
        <p className="text-gray-400 text-sm mb-2">
Size Charge: ₹{sizePrice[size]}
</p>

        {/* CHECKOUT BUTTON */}

        <button
          className="w-full bg-indigo-600 hover:bg-indigo-700 p-3 rounded font-bold"
          onClick={() => alert(`Order placed!\nSize: ${size}\nPrice: ₹${finalPrice}`)}
        >
          Confirm Checkout
        </button>

      </div>

    </div>

  )

}
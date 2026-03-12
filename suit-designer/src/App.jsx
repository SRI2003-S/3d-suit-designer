import { useState } from "react"
import SuitViewer from "./components/SuitViewer"
import { useNavigate } from "react-router-dom"

function App() {

  const [color, setColor] = useState("#ffffff")
  const [pantColor, setPantColor] = useState("#000000")
  const [socksColor, setSocksColor] = useState("#ffffff")
  const [hatColor, setHatColor] = useState("#333333")
  const [glassColor, setGlassColor] = useState("#000000")
  const [skinColor, setSkinColor] = useState("#fdbcb4")
  const [shoeColor, setShoeColor] = useState("#000000")
  const [texture, setTexture] = useState(null)

  const [showJacket, setShowJacket] = useState(true)
const [showPant, setShowPant] = useState(true)

const basePrice = 5990
const navigate = useNavigate()

const getColorPrice = (c) => {
  const premium = ["#2563eb","#dc2626","#9333ea","#f97316"]
  return premium.includes(c) ? 240 : 180
}

const totalPrice =
  basePrice +
  getColorPrice(color) +
  getColorPrice(pantColor) +
  getColorPrice(shoeColor)
  return (

<div className="h-screen w-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black flex">
      {/* LEFT SIDE — 3D VIEWER */}

      <div className="flex-1 flex flex-col items-center justify-center p-8">

        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            3D Suit Designer
          </h1>
          <p className="text-gray-400 text-sm tracking-widest">
            Customize Your Perfect Suit
          </p>
        </div>

        <div className="w-full h-full flex">

         <SuitViewer
  color={color}
  pantColor={pantColor}
  socksColor={socksColor}
  hatColor={hatColor}
  glassColor={glassColor}
  skinColor={skinColor}
  shoeColor={shoeColor}
  texture={texture}
  showJacket={showJacket}
  showPant={showPant}
/>

        </div>

      </div>


      {/* RIGHT SIDE — CUSTOMIZATION PANEL */}

      <div className="w-80 bg-gray-950 border-l border-gray-800 p-8 overflow-y-auto shrink-0">

        <h2 className="text-2xl font-bold text-white mb-8 tracking-wider">
          CUSTOMIZE
        </h2>


        {/* COLOR PICKERS */}

        <div className="mb-10">

          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Parts Color
          </h3>

          <div className="grid grid-cols-3 gap-3">

            <ColorBox label="Jacket" value={color} setValue={setColor} />
            <ColorBox label="Pants" value={pantColor} setValue={setPantColor} />
            <ColorBox label="Socks" value={socksColor} setValue={setSocksColor} />
            <ColorBox label="Hat" value={hatColor} setValue={setHatColor} />
            <ColorBox label="Glass" value={glassColor} setValue={setGlassColor} />
            <ColorBox label="Skin" value={skinColor} setValue={setSkinColor} />
            <ColorBox label="Shoe" value={shoeColor} setValue={setShoeColor} />

          </div>

        </div>

        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-8 mb-4">
  Toggle Parts
</h3>

<div className="grid grid-cols-2 gap-3">

<button onClick={() => setShowJacket(!showJacket)}
className="bg-gray-800 text-white p-2 rounded">
Jacket
</button>

<button onClick={() => setShowPant(!showPant)}
className="bg-gray-800 text-white p-2 rounded">
Pants
</button>
</div>
        


        {/* JACKET QUICK COLORS */}

        <div className="mb-10">

          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
            Jacket Colors
          </h3>

          <div className="grid grid-cols-5 gap-2">

            <ColorButton color="#2563eb" setColor={setColor}/>
            <ColorButton color="#dc2626" setColor={setColor}/>
            <ColorButton color="#16a34a" setColor={setColor}/>
            <ColorButton color="#facc15" setColor={setColor}/>
            <ColorButton color="#9333ea" setColor={setColor}/>
            <ColorButton color="#ec4899" setColor={setColor}/>
            <ColorButton color="#f97316" setColor={setColor}/>
            <ColorButton color="#06b6d4" setColor={setColor}/>
            <ColorButton color="#84cc16" setColor={setColor}/>
            <ColorButton color="#4f46e5" setColor={setColor}/>

          </div>
          {/* SMALL CART BOX */}

  <div className="mt-8 bg-gray-900 border border-gray-700 rounded-lg p-4 flex items-center justify-between hover:scale-105 transition">

  <div>
    <p className="text-gray-400 text-xs">Estimated Price</p>
    <p className="text-white text-lg font-bold animate-pulse">₹{totalPrice}</p>
  </div>

 <button
  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm"
  onClick={() => navigate("/cart", { state: { price: totalPrice } })}>
  Checkout
</button>

    </div>

        </div>

      </div>

    </div>

  )
}


function ColorBox({ label, value, setValue }) {

  return (

    <div className="relative">

      <input
        type="color"
        value={value}
        className="w-full h-24 rounded-lg cursor-pointer border-2 border-gray-700"
        onChange={(e) => setValue(e.target.value)}
      />

      <label className="absolute inset-0 flex items-center justify-center text-white text-xs font-bold pointer-events-none bg-black bg-opacity-40 rounded-lg">
        {label}
      </label>

    </div>

  )

}


function ColorButton({ color, setColor }) {

  return (

    <button
      className="w-8 h-8 rounded-full border-2 border-gray-600"
      style={{ backgroundColor: color }}
      onClick={() => setColor(color)}
    />

  )

}

export default App
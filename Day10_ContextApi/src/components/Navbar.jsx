
import React, { useContext } from 'react'
import { MyShop } from '../context/MyCart'

const Navbar = () => {
  let {setToggle,}=useContext(MyShop)
  return (
    <nav className="bg-[#163A2D] text-[#F5F1E8] px-6 md:px-12 py-5 shadow-lg">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl md:text-3xl font-extrabold tracking-wide">
          Green<span className="text-[#A8C3A0]">Mart.</span>
        </h1>

        {/* Navigation */}
        <div className="flex items-center gap-5 md:gap-8">

          <button
            onClick={()=>setToggle(false)}
            
            className="cursor-pointer hover:text-[#A8C3A0] transition font-medium"
          >
            Home
          </button>

          <button
            onClick={()=>setToggle(true)}
            className="cursor-pointer relative flex items-center gap-2 hover:text-[#A8C3A0] transition"
          >
            <span>Cart</span>

            <span className="bg-[#A8C3A0] text-[#163A2D] text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
              {/* {cartCount} */}
            </span>
          </button>

          <button className="bg-[#F5F1E8] text-[#163A2D] px-4 py-2 rounded-full font-semibold hover:bg-[#DCE8D5] transition">
            Login
          </button>

        </div>
      </div>
    </nav>
  )
}

export default Navbar

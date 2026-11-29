
import React, { useContext } from 'react'
import { MyShop } from '../context/MyCart'

const Product = ({product}) => {
  let {setAddToCard } = useContext(MyShop)
  return (
    <div className="group bg-[#F5F1E8] rounded-2xl p-4 border border-[#DCE8D5] hover:shadow-xl hover:shadow-[#163A2D]/10 hover:-translate-y-1 transition-all duration-300">

      {/* Product Image */}
      <div className="h-56 bg-[#E6EDE2] rounded-xl flex items-center justify-center p-5 overflow-hidden">

        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-contain group-hover:scale-110 transition-transform duration-500"
        />

      </div>

      {/* Product Details */}
      <div className="mt-5">

        <div className="flex justify-between items-center mb-3">

          <span className="text-xs font-semibold capitalize text-[#47745A] bg-[#DCE8D5] px-3 py-1.5 rounded-full">
            {product.category}
          </span>

          <span className="text-sm font-semibold text-[#B47735]">
            ★ {product.rating.rate}
          </span>

        </div>

        <h2 className="text-lg font-bold text-[#263B32] line-clamp-2 min-h-14">
          {product.title}
        </h2>

        <p className="text-sm text-[#78877B] mt-2 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex justify-between items-end mt-5">

          <div>
            <p className="text-xs text-[#78877B] mb-1">Price</p>

            <h3 className="text-2xl font-extrabold text-[#163A2D]">
              ${product.price}
            </h3>
          </div>

          <p className="text-xs text-[#78877B]">
            {product.rating.count} Reviews
          </p>

        </div>

        {/* Add to Cart */}
        <button
          onClick={() => setAddToCard((prev)=>[...prev,product] )}
          className="w-full mt-5 bg-[#47745A] text-white font-semibold py-3 rounded-xl hover:bg-[#163A2D] active:scale-95 transition-all duration-300"
        >
          Add to Cart +
        </button>

      </div>
    </div>
  )
}

export default Product

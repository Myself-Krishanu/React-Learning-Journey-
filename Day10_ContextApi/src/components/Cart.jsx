
import React from 'react'
import { useContext } from 'react'
import { MyShop } from '../context/MyCart'

const Cart = () => {
  let {addToCard,setToggle,setAddToCard}= useContext(MyShop)
  const totalPrice = addToCard.reduce(
    (total, item) => total + item.price,
    0
  )
const onHomeClick = () => {
    setToggle(false)
}
  return (
    <div className="min-h-screen bg-[#E8EFE5] px-4 py-10 md:px-10">

      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-10">

          <div>
            <p className="text-sm text-[#66816C] font-semibold uppercase tracking-[3px]">
              Your Shopping
            </p>

            <h1 className="text-4xl font-extrabold text-[#163A2D] mt-2">
              Shopping Cart
            </h1>

            <p className="text-[#78877B] mt-2">
              {addToCard.length} items in your cart
            </p>
          </div>

          <button
            onClick={onHomeClick}
            
            className="bg-[#163A2D] text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#47745A] transition duration-300"
          >
            ← Continue Shopping
          </button>

        </div>

        {addToCard.length === 0 ? (

          /* Empty Cart */
          <div className="bg-[#F5F1E8] border border-[#DCE8D5] rounded-3xl p-12 text-center shadow-sm">

            <div className="text-6xl mb-5">
              🛒
            </div>

            <h2 className="text-2xl font-bold text-[#163A2D]">
              Your cart is empty!
            </h2>

            <p className="text-[#78877B] mt-3 mb-6">
              Looks like you haven't added anything yet.
            </p>

            <button
              onClick={onHomeClick}
              className="bg-[#47745A] text-white px-7 py-3 rounded-xl font-semibold hover:bg-[#163A2D] transition"
            >
              Explore Products
            </button>

          </div>

        ) : (

          /* Cart Content */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Product List */}
            <div className="lg:col-span-2 space-y-4">

              {addToCard.map((item, index) => (

                <div
                  key={`${item.id}-${index}`}
                  className="bg-[#F5F1E8] border border-[#DCE8D5] rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-center gap-5 hover:shadow-md transition duration-300"
                >

                  {/* Image */}
                  <div className="w-32 h-32 shrink-0 bg-[#E6EDE2] rounded-xl p-4 flex items-center justify-center">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1 text-center sm:text-left min-w-0">

                    <p className="text-xs text-[#66816C] uppercase font-semibold tracking-wider">
                      {item.category}
                    </p>

                    <h2 className="text-lg font-bold text-[#263B32] mt-2 line-clamp-2">
                      {item.title}
                    </h2>

                    <p className="text-sm text-[#78877B] mt-2">
                      ★ {item.rating.rate} Rating
                    </p>

                    <h3 className="text-xl font-extrabold text-[#47745A] mt-3">
                      ${item.price.toFixed(2)}
                    </h3>

                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemove(index)}
                    className="shrink-0 bg-[#F1DDD4] text-[#A34E36] px-5 py-2.5 rounded-xl font-semibold hover:bg-[#EAC7B9] transition"
                  >
                    Remove
                  </button>

                </div>

              ))}

            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">

              <div className="bg-[#163A2D] text-[#F5F1E8] rounded-2xl p-6 shadow-lg lg:sticky lg:top-8">

                <h2 className="text-2xl font-bold mb-6">
                  Order Summary
                </h2>

                <div className="flex justify-between text-[#C5D6C7] mb-4">
                  <span>Total Items</span>
                  <span>{addToCard.length}</span>
                </div>

                <div className="flex justify-between text-[#C5D6C7] mb-4">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-[#C5D6C7] mb-5">
                  <span>Shipping</span>
                  <span className="text-[#A8C3A0]">Free</span>
                </div>

                <div className="border-t border-[#47745A] pt-5 flex justify-between items-center">

                  <span className="font-semibold">
                    Total Amount
                  </span>

                  <span className="text-2xl font-extrabold text-[#DCE8D5]">
                    ${totalPrice.toFixed(2)}
                  </span>

                </div>

                <button
                  className="w-full mt-7 bg-[#DCE8D5] text-[#163A2D] py-3 rounded-xl font-bold hover:bg-[#A8C3A0] transition"
                >
                  Proceed to Checkout →
                </button>

                <p className="text-xs text-[#A8C3A0] text-center mt-4">
                  Thank you for shopping with us!
                </p>

              </div>

            </div>

          </div>

        )}

      </div>
    </div>
  )
}

export default Cart

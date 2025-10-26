import {createSlice} from "@reduxjs/toolkit"
import Card from "../components/Card"
import { useEffect, useState } from "react"
import CartItem from "../components/CartItem"
import {useSelector} from "react-redux"


function Cart (){
    const {cart}=useSelector((state)=>state)
    const [Amount,setAmount]=useState(0)
    useEffect(()=>{
        setAmount(cart.reduce((acc,cur)=>acc+cur.price,0))
    },[cart])
    return(
     <div className="h-full w-full">
  {cart.length > 0 ? (
    <div className="flex flex-row w-full justify-between gap-4 h-full">
      
      
      <div className="flex flex-col w-2/3 h-full overflow-y-auto p-2 gap-3 items-center">
        {cart.map((Item, index) => (
          <CartItem key={index} item={Item} />
        ))}
      </div>

     
      <div className="flex flex-col w-1/3 h-[25rem] justify-between p-6 bg-slate-800 text-white rounded-lg shadow-lg gap-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold">Your Cart</h2>
          <h3 className="text-xl font-semibold">Summary</h3>
          <p>Total items: <span className="font-medium">{cart.length}</span></p>
        </div>
        <div className="space-y-2">
          <p className="text-xl font-bold">Total Amount: <span className="text-green-400">${Amount}</span></p>
          <button className="w-full py-2 bg-green-500 rounded hover:bg-green-600 transition font-semibold">
            Checkout
          </button>
        </div>
      </div>

    </div>
  ) : (
    <div className="text-center mt-20">
      <h1 className="text-2xl font-bold">No products found</h1>
      <button className="mt-4 py-2 px-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition">
        Go To Home
      </button>
    </div>
  )}
</div>


    )
}
export default Cart;
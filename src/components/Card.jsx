import { useDispatch, useSelector } from "react-redux";
import { add,remove } from "../redux/slices/CreateSlice";
import { toast } from "react-toastify";
import { useState } from "react";

function Card({product}){
   const {cart}=useSelector((state)=>state)
   const [state,setState]=useState(false)
   const [state2,setState2]=useState(false)
   const dispatch=useDispatch()
   function removeCart(){
         dispatch(remove(product.id))
        toast.error("removed from cart ")

   }
   function AddtoCart(){
         dispatch(add(product))
         
           toast.success("added successfully ")
   }
      function more(){
         setState(!state)
      }

      function more2(){
         setState2(!state2)
      }
    return(
    <div className="flex flex-col w-full h-full items-center justify-between text-center gap-4 p-4 border border-gray-700 rounded-lg shadow-md bg-slate-900 text-white hover:scale-105 transition duration-300 ease-in">
  
  
  <div className="flex flex-row items-end w-full">
    <p className="font-bold text-xl text-left break-words">
      {state2 ? product.title : product.title.split(" ").slice(0, 3).join(" ")}
      <span onClick={more2} className="cursor-pointer text-green-400 ml-1">...</span>
    </p>
  </div>

  
  <div className="flex flex-row items-center w-full">
    <p className="text-gray-400 text-left">
      {state ? product.description : product.description.substring(0, 100)}
      <span onClick={more} className="cursor-pointer text-green-400 ml-1">...</span>
    </p>
  </div>

 
  <div>
    <img src={product.image} alt={product.title} className=" w-30 object-cover " />
  </div>


  <div className="flex flex-row justify-around w-full mt-2">
    <p className="font-semibold">$ {product.price}</p>

    {cart.some((p) => p.id === product.id) ? (
      <button onClick={removeCart} className="px-3 py-1 bg-green-400 rounded hover:bg-green-500 transition">
        Remove Item
      </button>
    ) : (
      <button onClick={AddtoCart} className="px-3 py-1 bg-green-400 rounded hover:bg-green-500 transition">
        Add to Cart
      </button>
    )}
  </div>

</div>

    )
}

export default Card;
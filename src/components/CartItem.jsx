 import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import { remove } from "../redux/slices/CreateSlice";

 
 function CartItem({item}){

    
    const dispatch=useDispatch()

     function deletefun(){
        
      dispatch(remove(item.id))
      console.log(item)
        console.log(item.id)
    
 }
   return (

  <div className="flex flex-col p-4 bg-slate-900 w-2/3 text-white rounded-lg border border-gray-700 gap-3">
    {/* Product Image */}
    <div className="flex justify-center">
      <img src={item.image} alt={item.title} className="w-40  object-cover rounded" />
    </div>

    {/* Product Info */}
    <div className="flex flex-col gap-1 text-center">
      <h1 className="text-xl font-bold">{item.title}</h1>
      <p className="text-gray-300 text-sm">{item.description}</p>
    </div>

    {/* Price and Delete */}
    <div className="flex justify-between items-center mt-2">
      <p className="text-lg font-semibold">$ {item.price}</p>
      <button 
        onClick={deletefun} 
        className="p-2 bg-red-600 rounded hover:bg-red-700 transition"
      >
        <MdDelete size={20} />
      </button>
    </div>
  </div>


);

}
export default CartItem
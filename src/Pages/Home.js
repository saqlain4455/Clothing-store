import { useEffect, useState } from "react"
import Card from "../components/Card"
import Spinner from "../Spinner.js"




function Home(){
    
    const [products,setProduct]=useState([])
    const [loading,setLoading] =useState(false)

useEffect(  ()=>{
    const getInfo= async ()=>{
         try{
        setLoading(true)
        const ApiUrl="https://fakestoreapi.com/products"
    const res= await fetch(ApiUrl)
    const data= await res.json()
    console.log(data)
    setProduct(data)
    setLoading(false)
    }catch(error){
        console.log(error)
    }
    }
   getInfo()
    


},[])

return(
  <div className="min-h-screen w-8/12 mx-auto flex justify-center items-center">
  {loading ? (
    <Spinner />
  ) : products.length === 0 ? (
    <p className="text-center w-full">No products found</p>
  ) : (
    <div className="grid grid-cols-3 gap-4 w-full">
      {products.map((product) => (
        <Card key={product.id} product={product} />
      ))}
    </div>
  )}
</div>


    )
}
export default Home
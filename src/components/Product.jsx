

function Product(props) {
    //{ product : {}}
   
  return (
    <div className="text-center p-3 bg-gray-300">
        <img src={props.product.image} alt="" className="w-full" />
        <p className="text-2xl">{props.product.title}</p>
        {/* <p className="text-sm">{props.product.description}</p> */}
    </div>
  )
}

export default Product
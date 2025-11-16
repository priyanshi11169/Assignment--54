import { useState } from 'react'
import './Product'

function Product({image,category,title,rating,price}) {
  const [count, setCount] = useState(0)

  return (
    <div className='w-70 space-y-1 '>
      <img src={image} alt="" className='w-full h-80 object-cover'/>
      <h1 className='text-gray-500'>{category}</h1>
      <h1 className='text-xl font-semibold'>{title}</h1>
      <img src={rating} alt="" className='w-20' />
      <h1 className='font-semibold'>{price}</h1>
    </div>
  )
}

export default Product
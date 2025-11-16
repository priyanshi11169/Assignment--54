import { useState } from 'react'
import Product from './Product'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=''>
      <div className='h-15  bg-white '>
        <img src="https://ams3.digitaloceanspaces.com/graffica/2023/03/amazon_logo._CB633267048_.png" alt="" className='h-full w-50 object-cover'/>
      </div>
    <div className='flex flex-col gap-8 p-10 m-20  shadow-2xl bg-white'> 
      <select name="" id="" className=' text-gray-700 border border-gray-300 px-9 py-2 self-end '>
        <option value="default" className=' bg-color-gray-600 self-end'>Default Sorting</option>
      </select>
    <div className='flex flex-wrap gap-4 space-y-10 justify-center'>
      <Product image="https://www.yourprint.in/wp-content/uploads/2017/05/Patch_Black.jpg" category="Mugs" title="Black Printed Coffee Mug" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$15.00"/>
      <Product image="https://assets.myntassets.com/h_200,w_200,c_fill,g_auto/h_1440,q_100,w_1080/v1/assets/images/19611722/2022/8/23/144b01cf-61f2-4ecf-880b-3077657b8f641661241995456JCPLBlackWhiteFloralPrintedCeramicGlossyMugsSetofCupsandMugs1.jpg" category="Mugs" title="Father's Day Coffee Mug" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$19.00"/>
      <Product image="https://assets.myntassets.com/h_200,w_200,c_fill,g_auto/h_1440,q_100,w_1080/v1/assets/images/23738614/2023/6/23/97810956-00d7-4002-b77d-a8850745d3bd1687526191554SnitchMenGreenPrintedRawEdgeT-shirt3.jpg" category="Tshirts" title="Green Printed T-shirt" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$34.00"/>
      <Product image="https://www.yourprint.in/wp-content/uploads/2017/05/Patch_Black.jpg" category="Mugs" title="Personalised Mug" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$15.00"/>
      
      <Product image="https://th.bing.com/th/id/OIP.Mdco5g6z8GrvuAUvsIS-FgHaHa?w=206&h=206&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" category="T-Shirts" title="Printed Dark Blue T-shirt" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$34.00"/>
      <Product image="https://th.bing.com/th/id/OIP.UQSS1dFXR5W51nWbWQA3SgHaHa?w=208&h=208&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" category="T-Shirts" title="Printed Brown T-shirt" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$34.00"/>
      <Product image="https://tse1.mm.bing.net/th/id/OIP.KPy_s68U6t1koqLeN4GXBAHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3" category="T-Shirts" title="Printed Green T-shirt" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$34.00"/>
      <Product image="https://th.bing.com/th/id/OIP.8jTJVsscDqN5GXMrrVnGWwHaHa?w=154&h=180&c=7&r=0&o=7&cb=12&dpr=1.3&pid=1.7&rm=3" category="T-Shirts" title="Printed Tshirt Coffee Black Color" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$34.00"/>
      <Product image="https://img.freepik.com/premium-photo/orange-tshirt-with-blank-background_1010426-1923.jpg" category="T-Shirts" title="Typography Teal Printed T-shirt" rating="https://as2.ftcdn.net/v2/jpg/05/01/42/71/1000_F_501427136_nQLlB2JDcMG5N0A6psegcWZaJ2yt3hmb.jpg" price="$34.00"/>
      </div>
    
    <div className='space-x-1'>
      <button className='border-2 border-red-500 py-2 px-4'>1</button>
      <button className='border-2 border-red-500 py-2 px-4'>1</button>
      <input  name="" id="" value="->" className='border-2 border-red-500 py-2 px-3 w-11 text-red-800' />
      
    </div>
    </div>
    <div className='h-15 flex bg-gray-700 place-content-around items-center'>
        <p className='text-white'>Copyright 2022 | CodeYogi</p>
        <p className='text-white'>Powered By CodeYogi</p>
      </div>
      </div>
    
  )
}

export default App
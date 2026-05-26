import React from 'react'
import Link from 'next/link';
import Image from 'next/image';

const page = ({params}) => {
    const unwrappedParams = React.use(params);
    const plantName = (unwrappedParams.search.replace(/%20/g, " ")).replace(" ","_");
    const photo = unwrappedParams.search.replace(/%20/g, " ")
    const plants = {
      peace_lily:1000,
      succulent_plant:700,
      string_of_pearls:500,
      aglonema_manila:540,
      areca_palm:680,
      calathea_orbifolia:450,
      calathea_white_fusion:350,
      double_chandani:240,
      madhukamini_flower:320,
      // 2_tier_stand:500,
      multi_tiered_stand:700,
      plant_stand:500,
      



    }
    
  return (
    <div>
      
      
        {(plantName.toLowerCase() in plants) && 
        
        
        <div className=" w-1/3 flex-col">
                    <div className='flex justify-center items-center'>
                    <div className=" flex flex-col justify-center items-center">
                    <Image width={"350"} height={"350"} src={`/natural/${photo}.jpg`} alt="" />
                    <h2 className='text-xl font-bold my-3'>{photo}</h2>
                    <h2>Price : ₹ {plants[plantName.toLowerCase()]}</h2>
                    <Link href={`/${photo}/${plants[plantName.toLowerCase()]}`}>
                    <button className='bg-green-300 px-10 py-3 rounded-2xl text-2xl font-bold mt-5'>Buy Now</button>
                    </Link>
        </div>
                    </div>
                </div>
        
        }
        {(!(plantName.toLowerCase() in plants)) && 
        <div className='flex flex-col justify-center items-center mt-20'>
                        <h2 className=' px-10 py-5 rounded-2xl text-4xl font-bold mt-10 text-red-700'>Not Found!!!</h2>
                        
                    </div>}
    </div>
  )
}

export default page

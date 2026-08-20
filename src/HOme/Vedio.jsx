import React from 'react'
import Vedioplay from '../../public/vedio.mp4'

const Vedio = () => {
  return (
    <div className='w-full h-full overflow-hidden '>
          <video className='h-full w-full overflow-hidden object-cover opacity-25 ' autoPlay muted playsInline loop src={Vedioplay} />
    </div>
  )
}

export default Vedio
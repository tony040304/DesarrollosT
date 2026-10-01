import { ArrowRightIcon } from '@phosphor-icons/react'
import React from 'react'

const Button = () => {
  return (
    <div>
        <button className="bg-neon hover:bg-neon/80 cursor-pointer text-xs text-neonblue font-bold py-1 px-2 rounded flex flex-row items-center justify-center mt-2">
            Ver servicio <ArrowRightIcon />
        </button>
    </div>
  )
}

export default Button
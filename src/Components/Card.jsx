import React from 'react'

function Card({ data }) {
    return (
        <div className='bg-zinc-200 p-3 flex flex-col
         flex-wrap items-center justify-center rounded-lg w-[25%]'>
            <img src={data.thumbnail} alt="product_image" />
            <p className='text-center'>{data.title}</p>
        </div>
    )
}

export default Card;
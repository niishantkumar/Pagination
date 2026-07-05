import React from 'react'
import Card from './Card';

function Grid({ content }) {
    return (
        <div className='w-full flex flex-wrap p-3 items-center justify-center gap-3'>
            {content && content.map((product, id) => {
                return <Card key={id} data={product} />
            })}
        </div>
    )
}

export default Grid;
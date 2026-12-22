import React from 'react'
import RightCard from './RightCard'


const RightContent = (props) => {
    console.log(props.users);
  return (
    <div id='right' className='h-full rounded-4xl overflow-x-auto p-6 w-3/4 flex flex-nowrap shrink-0 gap-10'>
        {props.users.map(function(elem, idx){
            return <RightCard key={idx} color={elem.color} id= {idx} img={elem.img} tag={elem.tag}/>
        })}
    </div>
  )
}

export default RightContent

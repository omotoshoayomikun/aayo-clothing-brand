import React from 'react'

function SmallBadge({title}: { title: string}) {
  return (
    <div className='h-4.5 w-19 uppercase border border-[#A3A3A3] flex items-center justify-center text-[#5E5E5E] text-[9px]'>{title}</div>
  )
}

export default SmallBadge
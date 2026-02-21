import React from 'react'
import MainCard from './MainCard'

function Tiles() {
  return (
    <div>
        <MainCard title="Total Revenue" amount="Rs.1,23,456.00" orders={23} paymentDate={new Date()}/>
    </div>
  )
}

export default Tiles
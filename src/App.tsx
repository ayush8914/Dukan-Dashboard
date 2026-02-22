import './App.css'
import AppBar from './components/AppBar'
import MainCard from './components/MainCard'
import RevenuCard from './components/RevenuCard'
import SideBar from './components/SideBar'
import { useState } from 'react'
import TransactionsSesction from './components/TransactionsSesction'

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className='flex bg-white-50'>
        <SideBar isSidebarOpen={isSidebarOpen} setIsSidebarOpen={setIsSidebarOpen} />
        <div className='w-full'>
        <AppBar setIsSidebarOpen={setIsSidebarOpen} IsSidebarOpen={isSidebarOpen} />
        <div className='pl-5 pt-5 text-2xl font-semibold'>
          <h1>Overview</h1>
        </div>
        <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 p-6 gap-6'>
            <div className=''>
              <MainCard title="Total Revenue" amount="Rs.1,23,456.00" orders={23} paymentDate={new Date()}/>
            </div>
            <div>
              <RevenuCard title="Amount Pending" amount="Rs.92,312.00" orders={13}/>
            </div>
            <div>
              <RevenuCard title="Amount Pending" amount="Rs.92,312.00" orders={13}/>
            </div>
        </div>
        <TransactionsSesction />
        </div>
    </div>
  )
}

export default App
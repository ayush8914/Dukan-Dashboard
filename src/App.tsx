import './App.css'
import MainCard from './components/MainCard'
import RevenuCard from './components/RevenuCard'

function App() {

  return (
    <div className='grid grid-cols-4'>
    <MainCard title="Total Revenue" amount="Rs.1,23,456.00" orders={23} paymentDate={new Date()}/>
    <RevenuCard title="Amount Pending" amount="Rs.92,312.00" orders={13}/>
    </div>
  )
}

export default App

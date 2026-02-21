import type { MainCardType } from "../types/MainCard"

function MainCard(props : MainCardType) {
  return (
    <div className="flex flex-col rounded-2xl shadow-sm w-full">
    <div className='bg-sky-700 text-white p-6'>
        <div className="text-slate-100 text-xl mb-2 font-semibold flex flex-row items-center gap-2">
            {props.title && props.title} 
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z" />
            </svg>

        </div>
        <div className="flex justify-between mt-6 items-center">
            <div className="text-3xl font-semibold">
                {props.amount && props.amount}
            </div>
            { props.orders && props.paymentDate &&
                <div className="text-slate-100 text-lg underline flex flex-row items-center gap-1">
                    <div >
                        {props.orders} Order(s)
                    </div>
                        <div ><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
                            </svg>
                        </div> 
                </div>
            }
        </div>
    </div>
        <div className="bg-sky-900 pl-5 p-1 ">
            { props.paymentDate &&
                <div className="text-slate-100 text-md  flex flex-row justify-between p-1">
                    <div className="">
                        Next Payment Date: 
                    </div>
                    <div className="pr-5">
                        {new Date(props.paymentDate).toLocaleDateString()}
                    </div>
                </div>
            }
        </div>
        </div>
  )
}

export default MainCard
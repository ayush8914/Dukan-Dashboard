import SearchBar from "./SearchBar"

function AppBar(props:any) {
  return (
    <div className="bg-white p-2 pl-4 pr-3 shadow-sm">
      
      <div className="flex justify-between items-center ">
        
        <div className="flex flex-row gap-4 items-center">
          <div className="text-xl font-semibold flex flex-row gap-1 items-center">
            <button className="lg:hidden" onClick={() => props.setIsSidebarOpen(!props.IsSidebarOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.633h16.5M3.75 12h16.5m-16.5 5.367h16.5" />
              </svg>
            </button>
            Payouts
          </div>

          <div className="flex flex-row gap-1 items-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="size-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"
              />
            </svg>
            <span className="hidden sm:block">How it works</span>
          </div>
        </div>

        <div className="w-1/3 sm:w-1/3">
          <SearchBar />
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-gray-400 hover:bg-slate-600 px-4 py-2 rounded-md hidden sm:block text-white">
            Logout
          </button>
          <button className="bg-gray-400 hover:bg-slate-600 px-4 py-2 rounded-md sm:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
            </svg>
          </button>

        </div>
      </div>
    </div>
  )
}

export default AppBar
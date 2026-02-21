import SearchBar from "./SearchBar"

function AppBar(props:any) {
  return (
    <div className="bg-white p-2 pl-4 pr-10 shadow-sm">
      
      {/* Sidebar Button */}    
      <div>
        <button
          data-drawer-target="default-sidebar"
          data-drawer-toggle="default-sidebar"
          aria-controls="default-sidebar"
          type="button"
          onClick={() => props.setIsSidebarOpen(true)}
          className="text-heading bg-transparent border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base ms-3 mt-3 text-sm p-2 focus:outline-none inline-flex sm:hidden"
        >
          <span className="sr-only">Open sidebar</span>

          <svg
            className="w-6 h-6"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2"
              d="M5 7h14M5 12h14M5 17h10"
            />
          </svg>
        </button>
      </div>

      {/* Main Bar */}
      <div className="flex justify-between items-center ">
        
        <div className="flex flex-row gap-4 items-center">
          <div className="text-xl font-semibold">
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
            <span>How it works</span>
          </div>
        </div>

        <div className="w-1/3">
          <SearchBar />
        </div>

        <div className="flex items-center gap-4">
          <button className="bg-gray-400 hover:bg-slate-600 px-4 py-2 rounded-md">
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}

export default AppBar

function SearchBar(props :any) {
  return (
    <div className="w-full relative">
      <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6 absolute left-3 top-2.5 text-gray-400">
         <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
      <input
        type="text"
        placeholder="Search features, tutorials, and etc."
        className="w-full p-2 pl-10 text-semibold text-gray-800 text-md border border-gray-300 bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}

SearchBar.propTypes = {}

export default SearchBar

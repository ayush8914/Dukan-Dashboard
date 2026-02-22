
function SideBar({ isSidebarOpen, setIsSidebarOpen }: any) {
  return (
    <>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-opacity-50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <div
        className={`
          fixed top-0 left-0 z-50 h-screen w-64 bg-gray-800 text-white p-6
          transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:block
        `}
      >
        <div className="flex justify-between items-center mb-6 lg:hidden">
          <div className="text-2xl font-semibold">Dukan Dashboard</div>
          <button onClick={() => setIsSidebarOpen(false)}>✕</button>
        </div>

        <div className="text-2xl font-semibold mb-6 hidden lg:block">
          Dukan Dashboard
        </div>

        <nav className="flex flex-col overflow-y-auto">
          {[
            "Home",
            "Orders",
            "Products",
            "Delivery",
            "Marketing",
            "Analytics",
            "Payouts",
            "Discounts",
            "Audience",
            "Appearance",
            "Plugins",
          ].map((item) => (
            <a
              key={item}
              href="#"
              className="hover:bg-gray-700 hover:p-2 p-2 rounded-md flex items-center gap-1"
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </>
  )
}

export default SideBar
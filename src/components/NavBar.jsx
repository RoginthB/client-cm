export default function NavBar({ title, menus }) {
    return (
        <>
            <div className="sticky top-0 z-50 w-3/4 mx-auto bg-gray-950 px-5 py-6 drop-shadow-gray-900 text-white rounded-full flex justify-between items-center" >
                <h3 className="text-2xl px-2 font-bold">{title}</h3>
                <div className="flex ">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-8">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>

                    {/* <input type="text" placeholder="Search" className="border-2 border-gray-900 rounded-full px-4 py-2" /> */}
                    {/* <ul className="flex justify-around space-x-2.5 px-2">
                {menus.map((menu)=><li className="px-4 py-2 bg-blue-800 rounded-full">{menu}</li>)}
            </ul> */}
                </div>
            </div>
        </>
    )
}
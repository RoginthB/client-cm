export default function NavBar({title,menus}){
    return(
        <>
        <div className="bg-gray-950 px-3 py-3 drop-shadow-gray-400 drop-shadow-xl text-white rounded-full flex justify-between items-center" >
            <h3 className="text-2xl px-2 font-bold">{title}</h3>
            <div className="flex ">
            <input type="text" placeholder="Search" className="border-2 border-gray-900 rounded-full px-2" />
            <ul className="flex justify-around space-x-2.5 px-2">
                {menus.map((menu)=><li className="px-2 bg-blue-800 rounded-2xl">{menu}</li>)}
            </ul>
            </div>
        </div>
        </>
    )
}
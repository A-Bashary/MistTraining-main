
function SortSection() {
    return (
        <>
            <div>
                <h1 className='text-white my-6 mx-5 text-2xl font-bold flex inline-grid'>Extensions List</h1>
                <div className="relative inline left-83 inset-x-0 text-white right-0">
                    <button className=" bg-[#2f354d] p-2 pr-4 pl-4 rounded-xl hover:cursor-pointer">All</button>
                    <button className="mx-3 bg-[#2f354d] p-2 pr-4 pl-4 rounded-xl hover:cursor-pointer">Active</button>
                    <button className="bg-[#2f354d] p-2 pr-4 pl-4 rounded-xl hover:cursor-pointer">Inactive</button>
                </div>
            </div>
        </>
    )
}

export default SortSection
import useFetch from "../../hooks/useFetch"
import {Link, NavLink } from 'react-router-dom'
function Sidebar() {
    const {data, loading, error} = useFetch("https://dummyjson.com/products/categories")

    if (loading) {
        return (
            <span className="loading loading-spinner loading-xl"></span>
        )
    }
    if (error) {
        return (
            <p className="text-red-500 text-xl font-bold">{error}</p>
        )
    }

    return (
        <aside className="bg-base-200 rounded-box p-4 h-full overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-center">Menu</h2>
            <ul className="menu bg-base-100 w-full rounded-box gap-2">
                {data && (
                    <li key="todos">
                        <NavLink to={"/"} className={({ isActive }) => isActive ? "btn btn-active" : "btn btn-ghost"}>
                            Todos
                        </NavLink>
                    </li>
                )}
                {data?.map((category) => (
                    <li key={category.slug}>
                        <NavLink to={`/categories/${category.slug}`} className={({ isActive }) => isActive ? "btn btn-active" : "btn btn-ghost"}>
                            {category.name}
                        </NavLink>
                    </li>
                ))}
            </ul>
            <input className="input  w-full mt-4 flex-col-1 focus:outline-none" type="text" placeholder="Buscar..." />
        </aside>
    )
}

export default Sidebar

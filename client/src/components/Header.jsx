import { NavLink} from 'react-router-dom'

 const navLinkClass = ({ isActive}) =>
    isActive ? 'text-indigo-600 font-semibold' : 'text-gray-600 hover:text-indigo-600'

 function Header(){
    return(
        <header className="bg-white shadow">
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
                <NavLink to="/" className="text-2xl font-bold text-indigo-600">ShopSphere</NavLink>

                <ul className='flex gap-6'>
                    <li>
                        <NavLink to="/" className={navLinkClass}>Home</NavLink>
                    </li>
                    <li>
                        <NavLink to="/about" className={navLinkClass}>About</NavLink>
                    </li>
                </ul>
            </nav>
        </header>
    )
 }

 export default Header
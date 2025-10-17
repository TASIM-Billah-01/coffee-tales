import { Link } from "react-router-dom";
import { FaBarsProgress } from "react-icons/fa6";
import { useState } from "react";

const Navbar = () => {
    const [status, setStatus] = useState('home');

    const handleStatus = x => {
        setStatus(x);
    }

    return (
        <div className="">

            <nav className="fixed z-20 top-0 left-0 right-0 shadow-xl hidden sm:block" style={{background: "linear-gradient(to right, #6A6865, #7A7875, #8C8A87)",}}>
                <article className="max-w-6xl mx-auto flex justify-between p-3 lg:p-4 xl:py-4 xl:px-0 text-white">
                    <h2 className="font-semibold text-lg"> COFFEE_BOOK</h2>
                    <menu className="flex gap-5 text-base font-light xl:text-lg xl:font-normal items-center" >
                        <Link to='/'          onClick={() => handleStatus('home')} className={`${status == 'home' ? 'text-yellow-200 font-semibold' : null}`}>Home</Link>
                        <Link to='/coffees'   onClick={() => handleStatus('coffees')} className={`${status == 'coffees' ? 'text-yellow-200 font-semibold' : null}`}>Coffees</Link>
                        <Link to='/Dashboard' onClick={() => handleStatus('dash')} className={`${status == 'dash' ? 'text-yellow-200 font-semibold' : null}`}>Dashboard</Link>
                    </menu>
                </article>
            </nav>

            <nav className="fixed z-20 top-0 left-0 right-0 sm:hidden" style={{background: "linear-gradient(to right, #6A6865, #7A7875, #8C8A87)",}}>
                <article className="p-3 flex justify-between items-center text-white">
                    <h2>COFFEE_BOOK</h2>
                    <menu>
                        <input type="checkbox" name="" id="Bars" className="hidden peer" />
                        <label htmlFor="Bars">
                            <FaBarsProgress className="text-gray-200" />
                        </label>
                        <ul className="bg-white peer-checked:flex flex-col w-full absolute left-0  shadow-xl space-y-1  p-3 mt-2 hidden text-gray-500 font-light">
                            <Link to='/'          onClick={() => handleStatus('home')} className={`${status == 'home' ? 'text-yellow-300 font-semibold' : null}`}>Home</Link>
                            <Link to='/coffees'   onClick={() => handleStatus('coffees')} className={`${status == 'coffees' ? 'text-yellow-300 font-semibold' : null}`}>Coffees</Link>
                            <Link to='/Dashboard' onClick={() => handleStatus('dash')} className={`${status == 'dash' ? 'text-yellow-300 font-semibold' : null}`}>Dashboard</Link>
                        </ul>
                    </menu>
                </article>
            </nav>           
        </div>
    );
};

export default Navbar;
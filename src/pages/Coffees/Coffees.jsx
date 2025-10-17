import { useLoaderData } from "react-router-dom";
import Cards from "../../components/Cards/Cards";
import { useState } from "react";

const Coffees = () => {
    const data = useLoaderData();
    const [coffees, setCoffees] = useState(data);
    const hanldeSort = x => {
       if(x == 'pops') {
        const sortData = [...data].sort((a,b) => b.popularity - a.popularity);
        setCoffees(sortData)
       } else {
        const sortRat = [...data].sort((a,b) => b.rating - a.rating);
        setCoffees(sortRat)
       }
    }
    return (
        <div className="my-16 lg:my-20">
            <section className="sm:flex sm:justify-between  my-4 items-center">
                <h2 className="px-4 text-gray-900 font-semibold text-lg sm:text-base lg:text-xl">Sort Coffee's by Popularity & Rating</h2>
                <menu className="flex gap-2 px-4 text-sm lg:text-base my-2 sm:my-0">
                    <button className="bg-yellow-500 text-white rounded px-4 py-2" onClick={() => hanldeSort('pops')}>sort by popularity</button>
                    <button className="bg-yellow-500 text-white rounded px-4 py-2" onClick={() => hanldeSort('rat')}>sort by rating</button>
                </menu>
            </section>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                    coffees.map( (item,index) => <Cards key={index} item={item}></Cards>)
                }
            </section>
        </div>
    );
};

export default Coffees;
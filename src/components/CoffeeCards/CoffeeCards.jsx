import { useLoaderData, useNavigate, useParams } from "react-router-dom";
import Cards from "../Cards/Cards";
import { useEffect, useState } from "react";

const CoffeeCards = () => {
    const data = useLoaderData();
    const [coffees, setCoffees] = useState([]);
    const {cats} = useParams();
    console.log(cats);
    const navigate = useNavigate();
    // const {cats} = useParams();
    useEffect(
        () => {
            if(cats) {
                const filter = [...data].filter(item => item.category === cats);
                setCoffees(filter)
                
            } else {
                setCoffees(data.slice(0,6))
            }
        }
        ,[cats, data])
    return (
        <div>

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {
                    coffees.map(item => <Cards key={item.id} item={item}></Cards>)
                }

            </section>
            <div className="pl-4">
                
                <button onClick={() => navigate('/coffees')} className="bg-blue-500 mt-4 pl-4 px-4 py-2 rounded-md text-white font-medium flex justify-start"> view all</button>  
            </div>
        </div>
    );
};

export default CoffeeCards;
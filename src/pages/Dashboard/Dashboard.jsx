import { useEffect, useState } from "react";
import Heading from "../../components/Heading/Heading";
import { getFavourite, remove } from "../CoffeeDetails";
import Cards from "../../components/Cards/Cards";


const Dashboard = () => {
    const [coffees, setCoffees] = useState([]);
    // const {pathname} = useLocation();
    // console.log(location);
    
    useEffect(() => {
        const favourites = getFavourite();
        setCoffees(favourites);
    },[])
    const handleRemove = id => {
        remove(id);
        const favourites = getFavourite();
        setCoffees(favourites);
    }
    return (
        <div className="my-14 sm:my-16 lg:my-20 flex justify-center">
            <div>

            <Heading title={'Welcome to Dashboard'} subs={'Manage coffees that you have previously added as favorite. You can view or remove them from her'}>
            </Heading>
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 justify-center  gap-5">
                {
                    coffees.map( (item,index) => <Cards handleRemove={handleRemove} key={index} item={item}></Cards>)
                }
            </section>
            </div>
        </div>
    );
};

export default Dashboard;
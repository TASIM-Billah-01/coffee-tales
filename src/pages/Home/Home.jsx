import { Outlet, useLoaderData } from "react-router-dom";
import Banner from "../../components/Banner/Banner";
import Heading from "../../components/Heading/Heading";
import Categories from "../../components/Categories/Categories";

const Home = () => {
    const categories = useLoaderData()
    console.log(categories);
    
    
    return (
        <div>
            <Banner></Banner>
            <Heading title={'Browse Coffees by Category'} subs={'Choose your desired coffee category to browse through specific coffees that fit in your taste.'}></Heading> 
            <Categories categories={categories}></Categories>
            <Outlet></Outlet>
        </div>
    );
};

export default Home;

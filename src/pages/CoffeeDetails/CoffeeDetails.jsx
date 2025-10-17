import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router-dom";
import Img from '../../assets/nutrition.png'
import { addToFavourite, getFavourite } from ".";


const CoffeeDetails = () => {
    const data = useLoaderData();

    const {id} = useParams();
    const [coffees, setCoffees] = useState([]);
    const [isFavourite, setIsFavourite] = useState(false);
    useEffect(() => {
        const find = data.find(item => item.id === parseInt(id));
        const favourites = getFavourite();
        const isExist = favourites.find(item => item.id == find.id);
        if(isExist) {
            setIsFavourite(true)
        }
        setCoffees(find)
    },[data, id])
    const {image,name ,nutrition_info,popularity, rating,making_process,ingredients} = coffees;
    const handleFunc = x => {
        addToFavourite(x)
        setIsFavourite(true)
    }
    return (
        <div className="my-20 px-4">
            <h1 className="text-gray-800 text-xl xl:text-2xl font-semibold my-4 sm:max-w-xl">A smooth and creamy coffee made with espresso and a generous amount of steamed milk.</h1>
            <img src={image} className="w-full h-[180px] sm:h-[330px] lg:h-[500px] rounded-lg  object-cover" alt="" />
            <menu className="flex justify-between items-center">
                <article className="px-1 my-4">
                    <h1 className="text-gray-900 text-xl font-light">{name}</h1>
                    <p className="text-gray-700 ">Popularity : {popularity}</p>
                    <p className="text-gray-700 ">Rating : {rating}</p>
                </article>
                <button onClick={() => handleFunc(coffees)}  className={`text-white px-2 py-1 rounded ${ isFavourite ? 'bg-gray-400 cursor-not-allowed' : 'bg-red-500'}`}>
                    {isFavourite ? 'add favorite' : 'add favorite'}
                </button>
            </menu>

            <h2><span className="block text-gray-900 text-xl font-light mb-2">Making Process : </span>
                <span className="text-gray-700 font-light">{making_process}</span>
            </h2>
            <section className="sm:flex sm:justify-between sm:items-center ">
                <article className="space-y-2 mt-4">
            <h2>
                <span className="block text-gray-900 text-xl font-light mb-2 ">Ingredients:</span>
                <section className="px-4 text-gray-700 font-light">
                    <ul className="list-disc list-inside">
                {
                    ingredients && ingredients.map(item => <li>{item}</li>)
                }
                </ul>
                </section>
            </h2>
            <h2>
                <span className="block text-gray-900 text-xl font-light mb-2 ">Nutrition:</span>
                <section className="px-4 text-gray-700 font-light">
                    <ul className="list-disc px-4"> 
                            <li>Calories: {nutrition_info?.calories}</li>
                            <li>Fat: {nutrition_info?.fat}</li>
                            <li>Carbohydrates: {nutrition_info?.carbohydrates}</li>
                            <li>Protein: {nutrition_info?.protein}</li>
                        
                    </ul>
                </section>
            </h2>
            </article>
                <img src={Img} className="sm:max-w-sm lg:max-w-lg mt-4 " alt="" />
            </section>
        </div>
    );
};

export default CoffeeDetails;
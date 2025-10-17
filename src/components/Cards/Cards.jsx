import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { FaTrash } from "react-icons/fa";

const Cards = ({item, handleRemove}) => {
    console.log(item);
    
    const {pathname} = useLocation();
    
    const {name, image, category, origin , type, id , rating, popularity} = item;
    return (
        <div className="relative px-4 sm:px-2">
            <section>

            <Link to={`/coffee/${id}`} className="">
            <section className="bg-white shadow-2xl rounded-lg" >
                <img src={image} className="lg:h-56 h-44 w-full rounded object-cover" alt="" />
                <article className="p-4 space-y-1 xl:text-lg">
                    <h1 className="font-semibold text-gray-800 xl:text-xl">{name}</h1>
                    <h2 className="text-gray-600">Category: {category}</h2>
                    <p className="text-gray-600 ">Type: {type}</p>
                    <p className="text-gray-600 ">Rating: {rating}</p>
                    <p className="text-gray-600 ">Popularity: {popularity}</p>
                </article>
            </section>
            </Link>
            {
                pathname == '/Dashboard' && <button onClick={() => handleRemove(id)} className="absolute -top-5 -right-5 bg-yellow-500 rounded-full p-2"><FaTrash  /></button>
            }
            </section>

        </div>
    );
};

export default Cards;
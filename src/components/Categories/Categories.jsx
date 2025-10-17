import { Link, useParams } from "react-router-dom";

const Categories = ({categories}) => {
    console.log(categories);
    const {cats} = useParams();
    console.log(cats);
    
    return (
        <div>
            <section className="grid grid-cols-1 sm:grid-cols-3 text-center space-y-1 sm:space-y-0 my-2 px-4 ">
                {/* {
                    categories.map( (item, index) => <Link className={`${ cats == item.category ? 'bg-red-600' : null} border-b-2 border-opacity-10 sm:border-b-0 text-gray-700 font-bold pb-1 inline-block`} key={index} to={`/coffeecards/${item.category}`}>{item.category}</Link> )
                } */}
                {
                    categories.map((item, index) => 
                        <menu className="flex justify-center " key={index}>
                            <Link to={`/coffeecards/${item.category}`} className={`${cats == item.category? "bg-red-600 text-white rounded-md" : ''} 
                            border-b-2 border-opacity-10 sm:block sm:w-full sm:border-b-0 text-gray-700 font-bold py-0.5 pb-1 px-3`}>{item.category}</Link>
                        </menu>
                    )
                }
            </section>
            
            <div className="border opacity-45  hidden sm:block  max-w-5xl mx-auto border-gray-600 my-4"></div>
        </div>
    );
};

export default Categories;
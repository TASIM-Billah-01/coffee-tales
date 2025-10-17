const Heading = ({title, subs}) => {
    return (
        <div className="text-center my-4 px-2 sm:px-4 space-y-2">
            <h1 className="text-gray-900 font-semibold text-xl sm:text-2xl lg:text-4xl mb-1">{title}</h1>
            <p  className="text-gray-500 font-normal text-sm sm:text-base lg:text-bae max-w-md mx-auto">{subs}</p>
        </div>
    );
};

export default Heading;

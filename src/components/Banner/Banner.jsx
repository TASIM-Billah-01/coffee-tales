import Image from '../../assets/banner.jpg'
const Banner = () => {
    return (
        <div>
            <img src={Image} className='xl:h-[600px] h-[150px] sm:h-[30 0px] w-full object-cover rounded-sm' alt="" />
        </div>
    );
};

export default Banner;
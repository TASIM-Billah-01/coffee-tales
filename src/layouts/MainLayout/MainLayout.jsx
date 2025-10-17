import { Outlet } from "react-router-dom";
import Navbar from "../../components/Navbar/Navbar";
import toast, { Toaster } from 'react-hot-toast';
 
const MainLayout = () => {
    return (
        <div className="max-w-6xl mx-auto">
            <Toaster></Toaster>
            <Navbar></Navbar> 
            {/* Dynamic content */}
            <section className="my-10 ">
                <Outlet></Outlet>
            </section>
            {/* Footer */}
        </div>
    );
};

export default MainLayout;
import { createBrowserRouter } from "react-router-dom";
import CoffeeCards from "../components/CoffeeCards/CoffeeCards";
import MainLayout from "../layouts/MainLayout/MainLayout";
import Coffees from "../pages/Coffees/Coffees";
import Dashboard from "../pages/Dashboard/Dashboard";
import Home from "../pages/Home/Home";
import CoffeeDetails from "../pages/CoffeeDetails/CoffeeDetails";

const routes = createBrowserRouter([
    {
        path : '/',
        element : <MainLayout></MainLayout>,
        children : [
            {
                path : '/',
                element : <Home></Home>,
                loader : () => fetch ('../categories.json'),
                children : [
                    {
                        
                        path : '/',
                        element : <CoffeeCards></CoffeeCards>,
                        loader : () => fetch ('../coffees.json'),

                    },
                    {
                        
                        path : '/coffeecards/:cats',
                        element : <CoffeeCards></CoffeeCards>,
                        loader : () => fetch ('../coffees.json'),

                    }
                ]
            },
            {
                path : '/coffees',
                element : <Coffees></Coffees>,
                loader : () => fetch ('../coffees.json'),

            },
            {
                path : '/coffee/:id',
                element : <CoffeeDetails></CoffeeDetails>,
                loader : () => fetch ('../coffees.json'),

            },
            {
                path : '/dashboard',
                element : <Dashboard></Dashboard>
            }
        ]
    }
])

export default routes;
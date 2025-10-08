import { createBrowserRouter } from "react-router";

import Root from "../Root/Root";
import Home from "../pages/Home";

import Apps from "../pages/Apps";
import AppDetails from "../pages/AppDetails";
import Installation from './../pages/Installation';
import NotFound from "../NotFound/NotFound";

const router=createBrowserRouter([
{
    path:"/",
    Component:Root,
    children:[
        {
            index:true,
            Component:Home
        },
        {
            path:"/home",
            Component:Home
        },
        {
            path:"/apps",
            Component:Apps
        },
        {
            path:"/app-details/:id",
            Component:AppDetails
        },
        {
            path:'/installation',
            Component:Installation
        },
        {
    path:"*",
    Component:NotFound
}
    ]
  
},

])
export default router
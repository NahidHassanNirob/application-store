import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import { ToastContainer} from 'react-toastify';
const Root = () => {
    return (
        <>
        <div className='flex flex-col min-h-screen'>
            <Navbar></Navbar>
            <main className='w-11/12 mx-auto flex-1'>
                <Outlet>

                </Outlet>
            </main>
            <Footer></Footer>
        </div>
        <ToastContainer></ToastContainer>

        </>
    );
};

export default Root;
import React from 'react';
import Navbar from '../component/Navbar/Navbar';
import Footer from '../component/Footer/Footer';
import { Outlet } from 'react-router';
import { ToastContainer } from 'react-toastify';
import ScrollToTop from '../component/ScrollToTop/ScrollToTop';

const Root = () => {
    return (
        <div>
            <div className='bg-[#FFF7ED]'>  
            <Navbar></Navbar>
            <ScrollToTop></ScrollToTop>
            <Outlet></Outlet>
            </div>
            <Footer></Footer>
            <ToastContainer position="top-center" />
        </div>
    );
};

export default Root;
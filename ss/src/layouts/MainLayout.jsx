import React from 'react';
import { Outlet } from "react-router-dom";
import Navbar from '../components/Navbars/Navbar';
import FooterLayout from './FooterLayout';

const MainLayout = () => {
    return (
        <div>
            <Navbar />
            <Outlet />
            <FooterLayout/>
        </div>
    );
};

export default MainLayout;

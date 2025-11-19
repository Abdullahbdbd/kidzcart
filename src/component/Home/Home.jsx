import React from 'react';
import Banner from '../Banner/Banner';
import { useLoaderData } from 'react-router';
import Products from '../Products/Products';
import Brands from '../Brands/Brands';
import PopularBrands from '../Popular Brands/PopularBrands';
import Blogs from '../Blogs/Blogs';
import VideoComponent from '../VideoComponent/VideoComponent';
import FeedBack from '../FeedBack/FeedBack';
import Subscribe from '../Subscribe/Subscribe';

const Home = () => {
    const data = useLoaderData();
    
    return (
        <div>
            <title>Home</title>
            <Banner></Banner> 
            <Brands></Brands>
            <PopularBrands></PopularBrands>
            <Products allData={data}></Products>
            <VideoComponent></VideoComponent>
            <Blogs></Blogs>
            <FeedBack></FeedBack>
            <Subscribe></Subscribe>
        </div>
    );
};

export default Home;
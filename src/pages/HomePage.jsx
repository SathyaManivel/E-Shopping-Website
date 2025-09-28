import React from 'react';
import { Link } from 'react-router-dom';  //Link used to reload content without reloading a page

export default function HomePage() {
    return (
        <div className='container'>
            <h1 className='title'>WELCOME TO E-SHOPPING</h1>
            <div className='home'>
                <img className='banner'
                    src="https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg"
                    alt="img" />

                <div className='category'>
                    <h1>PICK YOUR CATEGORY</h1>
                    <div className='links'>
                        <Link to={"/electronics"} className='links'>Electronics</Link>
                        <Link to={"/books"} className='links'>Books</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

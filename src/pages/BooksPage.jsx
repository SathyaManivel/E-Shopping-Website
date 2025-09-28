import React from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { books } from '../data/dataset';

export default function BooksPage() {

  // Navigate Programatically
  const navigate = useNavigate('');

  const navigateToHome = ()=>{
    navigate('/')
  }

  const navigateToProductDetails = (id)=>{
    navigate(`/books/${id}`)
  }

  return (
    <div>
      <div>
        <div className='card-header'>
          <h1>Books</h1>
          {/* <Link to={'/'} className='btn-danger-link'>Home</Link> */}
          <button className='btn-danger-link' onClick={navigateToHome}>Home</button>
        </div>
        <div className='card-grid'>
          {books.map((items) => {
            return <div className='card' key={items.id}>
              <img src={items.imageLink} 
              alt={items.name} 
              style={{height:'300px'}}/>
              <p>
                <span className='product-details'>Title :</span> {items.title}
              </p>
              <p>
                <span className='product-details'>Price :</span> {items.price}
              </p>
              <button className='btn-link' onClick={()=>{navigateToProductDetails(items.id)}}>View Product</button>
            </div>
          })}
        </div>
      </div>
    </div>
  )
}

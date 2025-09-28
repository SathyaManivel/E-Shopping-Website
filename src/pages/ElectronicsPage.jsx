import React from 'react'
import { Link } from 'react-router-dom';
import { electronics } from '../data/dataset';

export default function ElectronicsPage() {
  return (
    <div>
      <div className='card-header'>
        <h1>Electronics</h1>
        <Link to={'/'} className='btn-danger-link'>Home</Link>
      </div>
      <div className='card-grid'>
        {electronics.map((items) => {
          return <div className='card' key={items.id}>
            <img src={items.imageLink} alt={items.name} />
            <p>
              <span className='product-details'>Product :</span> {items.name}
            </p>
            <p>
              <span className='product-details'>Price :</span> {items.price}
            </p>
            {/* <Link to={`/electronics/${items.id}`} className='btn-link'>View Product</Link> Absolute Path - "/electronics" ('/') */}
            <Link to={`${items.id}`} className='btn-link'>View Product</Link>  {/* Relative Path - It adds the necessary component to the loaded page  "without (/)" */}
          </div>
        })}
      </div>
    </div>
  )
}
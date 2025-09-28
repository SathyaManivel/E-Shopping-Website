import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className='not-found'>
      <p className='errorNumber'>404</p>
      <p className='errorMessage'>Page Not Found</p>
      <Link className='btn-primary-link' to={'/'}>Home</Link>
    </div>
  )
}

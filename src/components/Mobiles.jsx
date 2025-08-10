import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';

const Mobiles = () => {
  const dispatch = useDispatch();
  const mobiles = useSelector(state => 
    state.cart.products.filter(p => p.category === 'mobile')
  );

  return (
    <div className="container mt-4">
      <h2 className='text-success fs-1'>MOBILES</h2>
      <div className="row">
        {mobiles.map(mobile => (
          <div key={mobile.id} className="col-md-4 mb-4">
            <div className="card h-100 text-info">
              <img 
                src={mobile.image} 
                className="card-img-top" 
                alt={mobile.name}
                style={{height: '200px', objectFit: 'cover'}}
              />
              <div className="card-body">
                <h5 className="card-title">{mobile.name}</h5>
                <p className="card-text">${mobile.price}</p>
                <button 
                  onClick={() => dispatch(addToCart(mobile.id))}
                  className="btn btn-primary"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mobiles;
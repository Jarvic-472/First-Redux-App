import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';

const Watches = () => {
  const dispatch = useDispatch();
  const watches = useSelector(state => 
    state.cart.products.filter(p => p.category === 'watch')
  );

  return (
    <div className="container mt-4">
      <h2 className='text-info fs-1'>WATCHES</h2>
      <div className="row">
        {watches.map(watch => (
          <div key={watch.id} className="col-md-4 mb-4">
            <div className="card h-100 text-warning">
              <img 
                src={watch.image} 
                className="card-img-top" 
                alt={watch.name}
                style={{height: '200px', objectFit: 'cover'}}
              />
              <div className="card-body">
                <h5 className="card-title">{watch.name}</h5>
                <p className="card-text">${watch.price}</p>
                <button 
                  onClick={() => dispatch(addToCart(watch.id))}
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

export default Watches;
import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cartSlice';

const Laptops = () => {
  const dispatch = useDispatch();
  const laptops = useSelector(state => 
    state.cart.products.filter(p => p.category === 'laptop')
  );

  return (
    <div className="container mt-4">
      <h2 className='text-danger  fs-1'>LAPTOPS</h2>
      <div className="row">
        {laptops.map(laptop => (
          <div key={laptop.id} className="col-md-4 mb-4">
            <div className="card h-100 text-success ">
              <img 
                src={laptop.image} 
                className="card-img-top" 
                alt={laptop.name}
                style={{height: '200px', objectFit: 'cover'}}
              />
              <div className="card-body">
                <h5 className="card-title">{laptop.name}</h5>
                <p className="card-text">${laptop.price}</p>
                <button 
                  onClick={() => dispatch(addToCart(laptop.id))}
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

export default Laptops;
import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const cartCount = useSelector(state => 
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-warning">
      <div className="container">
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link text-black fs-3" to="/laptops">Laptops</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-black fs-3" to="/mobiles">Mobiles</Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link text-black fs-3" to="/watches">Watches</Link>
            </li>
          </ul>
          <Link className="btn btn-outline-light btn-success text-info fs-5" to="/cart">
            Cart ({cartCount})
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
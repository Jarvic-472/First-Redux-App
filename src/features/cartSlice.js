import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  items: [],
  products: [
    // Laptops
    { id: 1, name: "Dell XPS", price: 1499, category: "laptop", image: "/images/laptop 1st.jpg" },
    { id: 2, name: "MacBook Pro", price: 1999, category: "laptop", image: "/images/laptop 3rd.jpg" },
    { id: 3, name: "HP Pavilion", price: 899, category: "laptop", image: "/images/laptop 1st.jpg" },
    
    // Mobiles
    { id: 4, name: "iPhone 15", price: 999, category: "mobile", image: "/images/mobile 1st.jpg" },
    { id: 5, name: "Samsung S23", price: 899, category: "mobile", image: "/images/mobile 2nd.jpg" },
    { id: 6, name: "Google Pixel", price: 799, category: "mobile", image: "/images/mobile 3rd.jpg" },
    
    // Watches
    { id: 7, name: "Apple Watch", price: 399, category: "watch", image: "/images/watch 1st.jpg" },
    { id: 8, name: "Galaxy Watch", price: 299, category: "watch", image: "/images/watch 2nd.jpg" },
    { id: 9, name: "Fitbit Sense", price: 299, category: "watch", image: "/images/watch 1st.jpg" }
  ]
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = state.products.find(p => p.id === action.payload);
      const existingItem = state.items.find(i => i.id === item.id);
      
      if(existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({...item, quantity: 1});
      }
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    }
  }
});

export const { addToCart, removeFromCart } = cartSlice.actions;
export default cartSlice.reducer;

import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice.jsx';
import CartItem from './CartItem.jsx';
import './ProductList.css';

// Plant catalog: 3 categories, 6 unique plants each, with thumbnail/name/price.
const plantsArray = [
  {
    category: 'Air Purifying Plants',
    plants: [
      {
        name: 'Snake Plant',
        image:
          'https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=400&q=80',
        description: 'Produces oxygen at night, improving air quality.',
        cost: '$15',
      },
      {
        name: 'Spider Plant',
        image:
          'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&q=80',
        description: 'Removes formaldehyde and xylene from the air.',
        cost: '$12',
      },
      {
        name: 'Peace Lily',
        image:
          'https://images.unsplash.com/photo-1616690710400-a16d146927c5?w=400&q=80',
        description: 'Removes mold spores and purifies the air.',
        cost: '$18',
      },
      {
        name: 'Boston Fern',
        image:
          'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?w=400&q=80',
        description: 'Adds humidity and removes pollutants.',
        cost: '$20',
      },
      {
        name: 'Rubber Plant',
        image:
          'https://images.unsplash.com/photo-1597055181449-b9d1c5f8b7b3?w=400&q=80',
        description: 'Easy to grow and improves air quality.',
        cost: '$17',
      },
      {
        name: 'Aloe Vera',
        image:
          'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&q=80',
        description: 'Purifies air and has healing properties.',
        cost: '$14',
      },
    ],
  },
  {
    category: 'Aromatic Fragrant Plants',
    plants: [
      {
        name: 'Lavender',
        image:
          'https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?w=400&q=80',
        description: 'Calming fragrance that reduces stress.',
        cost: '$16',
      },
      {
        name: 'Jasmine',
        image:
          'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=400&q=80',
        description: 'Sweet fragrance that promotes relaxation.',
        cost: '$19',
      },
      {
        name: 'Rosemary',
        image:
          'https://images.unsplash.com/photo-1515586000433-45406d8e6662?w=400&q=80',
        description: 'Fragrant herb that also repels insects.',
        cost: '$11',
      },
      {
        name: 'Mint',
        image:
          'https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?w=400&q=80',
        description: 'Refreshing aroma and culinary uses.',
        cost: '$10',
      },
      {
        name: 'Lemon Balm',
        image:
          'https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=400&q=80',
        description: 'Citrus scent that uplifts your mood.',
        cost: '$13',
      },
      {
        name: 'Basil',
        image:
          'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=400&q=80',
        description: 'Aromatic herb great for cooking.',
        cost: '$9',
      },
    ],
  },
  {
    category: 'Low Maintenance Plants',
    plants: [
      {
        name: 'ZZ Plant',
        image:
          'https://images.unsplash.com/photo-1632207691143-643e2a9a9361?w=400&q=80',
        description: 'Thrives on neglect and low light.',
        cost: '$21',
      },
      {
        name: 'Pothos',
        image:
          'https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0?w=400&q=80',
        description: 'Trailing vine that grows almost anywhere.',
        cost: '$12',
      },
      {
        name: 'Cast Iron Plant',
        image:
          'https://images.unsplash.com/photo-1620127252536-03bdfcf6d5c2?w=400&q=80',
        description: 'Nearly indestructible and tolerant.',
        cost: '$23',
      },
      {
        name: 'Succulent',
        image:
          'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&q=80',
        description: 'Stores water and needs little care.',
        cost: '$8',
      },
      {
        name: 'Chinese Evergreen',
        image:
          'https://images.unsplash.com/photo-1602923668104-8f9e03e77e62?w=400&q=80',
        description: 'Colorful foliage and easy to grow.',
        cost: '$22',
      },
      {
        name: 'Jade Plant',
        image:
          'https://images.unsplash.com/photo-1509587584298-0f3b3a3a1797?w=400&q=80',
        description: 'A hardy succulent said to bring luck.',
        cost: '$15',
      },
    ],
  },
];

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  // Track which plants have been added so we can disable their button.
  const [addedToCart, setAddedToCart] = useState({});

  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  // Total number of items in the cart, shown on the cart icon.
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    onHomeClick();
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar shown on both Product Listing and Cart pages */}
      <div className="navbar">
        <div className="navbar-brand">
          <img
            src="https://cdn-icons-png.flaticon.com/512/628/628283.png"
            alt="Paradise Nursery logo"
            className="navbar-logo"
          />
          <a href="#" onClick={handleHomeClick}>
            <h3>Paradise Nursery</h3>
          </a>
        </div>
        <div className="navbar-links">
          <a href="#" onClick={handleHomeClick}>Home</a>
          <a href="#" onClick={handlePlantsClick}>Plants</a>
          <a href="#" onClick={handleCartClick} className="cart-link">
            Cart
            {/* Cart icon showing the total number of items dynamically */}
            <span className="cart-icon">🛒</span>
            <span className="cart-count">{totalQuantity}</span>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid">
          {plantsArray.map((categoryObj, index) => (
            <div key={index} className="category-section">
              <h2 className="category-title">{categoryObj.category}</h2>
              <div className="product-list">
                {categoryObj.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex}>
                    <img
                      className="product-image"
                      src={plant.image}
                      alt={plant.name}
                    />
                    <h3 className="product-name">{plant.name}</h3>
                    <p className="product-description">{plant.description}</p>
                    <p className="product-price">{plant.cost}</p>
                    <button
                      className="add-to-cart-button"
                      onClick={() => handleAddToCart(plant)}
                      disabled={addedToCart[plant.name]}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handlePlantsClick} />
      )}
    </div>
  );
}

export default ProductList;

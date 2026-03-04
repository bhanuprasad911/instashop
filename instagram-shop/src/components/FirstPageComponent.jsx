{/* <Navbarcomponent/> */}
import React, { useEffect, useState } from 'react';
import Navbarcomponent from './Navbarcomponent';
import bhanuProfile from '../assets/bhanu_profile.jpg'
import ProfileComponent from './ProfileComponent';
import { useAuth } from '../context/AuthContext';


const FirstPageComponent = () => {
    const {user} = useAuth()
  const [products, setProducts] = useState([]);
  const [profileTab, setProfileTab]= useState(false)

  useEffect(() => {
    fetch('https://picture-cork-door-certified.trycloudflare.com/api/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  const igGradient = 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)';

  return (
      <div style={styles.appContainer}>
        <Navbarcomponent username={user.username} imagepath={user.profile} setProfiletab={setProfileTab} profileTab={profileTab}/>
        {profileTab && <ProfileComponent/>}

      {/* 2. Stories Section (Categories) */}
    

      {/* 3. Product Feed (Square Grid) */}
      <div style={styles.feedGrid}>
        {products.map(product => (
          <div key={product.id} style={styles.postCard}>
            <div style={styles.postHeader}>
              <div style={{...styles.miniCircle, background: igGradient}}></div>
              <span style={styles.username}>Premium_Ethnic_Store</span>
            </div>
            
            <img src={product.image} alt={product.name} style={styles.postImage} />
            
            <div style={styles.postContent}>
              <div style={styles.actionIcons}><span>❤️</span> <span>💬</span> <span>✈️</span></div>
              <p style={styles.likes}><strong>{product.price * 12} likes</strong></p>
              <p style={styles.caption}>
                <strong>{product.name}</strong> Available in {product.category} collection. ✨
              </p>
              <button style={{...styles.buyButton, background: igGradient}}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  appContainer: {
    backgroundColor: '#fafafa',
    minHeight: '100vh',
    paddingBottom: '50px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
  },
  navBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 20px',
    backgroundColor: '#fff',
    borderBottom: '1px solid #dbdbdb',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logo: {
    fontFamily: 'cursive',
    fontSize: '1.5rem',
    fontWeight: 'bold',
  },
  storySection: {
    display: 'flex',
    padding: '15px',
    overflowX: 'auto',
    backgroundColor: '#fff',
    borderBottom: '1px solid #dbdbdb',
    gap: '15px',
  },
  storyRing: {
    padding: '2px',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  storyCircle: {
    width: '60px',
    height: '60px',
    backgroundColor: '#eee',
    borderRadius: '50%',
    border: '2px solid white',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold',
  },
  feedGrid: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '10px',
  },
  postCard: {
    backgroundColor: '#fff',
    border: '1px solid #dbdbdb',
    marginBottom: '20px',
    borderRadius: '3px',
  },
  postImage: {
    width: '100%',
    aspectRatio: '1/1',
    objectFit: 'cover',
  },
  postContent: {
    padding: '12px',
  },
  buyButton: {
    width: '100%',
    border: 'none',
    color: 'white',
    padding: '8px',
    borderRadius: '4px',
    fontWeight: 'bold',
    marginTop: '10px',
    cursor: 'pointer',
  },
  username: { fontWeight: '600', marginLeft: '10px', fontSize: '14px' },
  postHeader: { display: 'flex', alignItems: 'center', padding: '10px' },
  miniCircle: { width: '30px', height: '30px', borderRadius: '50%' }
};

export default FirstPageComponent
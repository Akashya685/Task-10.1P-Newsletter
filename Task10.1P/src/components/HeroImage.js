import React from 'react';

function HeroImage() {
  return (
    <div style={{ margin: '20px 0' }}>
      <img
        src="/images/dragon.jpg" 
        alt="Hero Banner"
        style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '10px' }}
      />
    </div>
  );
}

export default HeroImage;

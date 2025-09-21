import React from 'react';

function Footer() {
  return (
    <div style={{ backgroundColor: '#319795', padding: '20px', color: 'white' }}>
      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div>
          <h4>Explore</h4>
          <p>Home</p>
          <p>Questions</p>
          <p>Articles</p>
          <p>Tutorials</p>
        </div>
        <div>
          <h4>Support</h4>
          <p>FAQs</p>
          <p>Help</p>
          <p>Contact Us</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h4>Stay Connected</h4>
          <img
            src="/images/social.avif"
            alt="Social Media Icons"
            style={{ width: '100px', height: 'auto', marginTop: '8px' }}
          />
        </div>
      </div>

    </div>
  );
}

export default Footer;

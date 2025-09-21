import React from 'react';
import { Input, Button } from 'semantic-ui-react';

function Header() {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '10px 20px',
      backgroundColor: '#f2f2f2',
      borderBottom: '1px solid #ccc'
    }}>
      <h2 style={{ margin: 0 }}>DEV@Deakin</h2>

      <div style={{ flexGrow: 1, margin: '0 20px' }}>
        <Input
          fluid
          icon="search"
          placeholder="Search..."
        />
      </div>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Button basic>Post</Button>
        <Button basic>Login</Button>
      </div>
    </div>
  );
}

export default Header;

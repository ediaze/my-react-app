import React, { useState } from 'react';
import UserProfile from './components/UserProfile';
import ShoppingList from './components/ShoppingList';
import MyButton from './components/MyButton';
import './App.css';

const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};

const products = [
  { title: 'Cabbage', isFruit: false, id: 1 },
  { title: 'Garlic', isFruit: false, id: 2 },
  { title: 'Apple', isFruit: true, id: 3 },
];

const App: React.FC = () => {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((prev) => prev + 1);
  };

  return (
    <>
      <h1>User Profile</h1>
      <UserProfile user={user} />

      <h1 style={{ marginTop: '2rem' }}>Shopping List</h1>
      <ShoppingList items={products} />

      <h1 style={{ marginTop: '2rem' }}>Counters that update together</h1>
      <MyButton count={count} onClick={handleClick} />
      <MyButton count={count} onClick={handleClick} />
    </>
  );
}

export default App;

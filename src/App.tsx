import React from 'react';
import Toolbar from './components/Toolbar';
import './App.css';

const App: React.FC = () => {
  return (
    <Toolbar
      onPlayMovie={() => alert('Playing!')}
      onUploadImage={() => alert('Uploading!')}
    />
  );
};

export default App;

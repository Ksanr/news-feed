import React from 'react';
import NewsFeed from './components/NewsFeed';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Новости</h1>
      <NewsFeed />
    </div>
  );
}

export default App;
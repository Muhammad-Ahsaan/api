import React from 'react';
import logo from './logo.svg';
import './App.css';
import Form from './Form';
import Login from './Login';
import User from './User';
import HomeContainer from './container/HomeContainer'

function App() {
  return(
    <div className='App'>
     {/* <h1>App Component</h1> */}
     <User data={{name:'Ahsan Akhtar',age:22}} />
     <HomeContainer />
    {/* <Form /> */}
    {/* <Login /> */}
    </div>
  );
}

export default App;
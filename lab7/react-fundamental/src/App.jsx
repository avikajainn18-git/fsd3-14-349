// function must return single element
// <> </> : fragements can be used to group multiple elements
// component: any JS function returns HTML directly
// component can be called as HTML tag
// component's first letter must be capital
// the tag must be closed

// import BookList from "./components/BookList";
// import { books } from "./data";

import { useState } from 'react';
import MyButton from './components/MyButton';
import MinusButton from './components/MinusButton';
import Products from './components/Products';


export default function App() {
  
  return (
    <>
    <Products/>
    </>
  );
}
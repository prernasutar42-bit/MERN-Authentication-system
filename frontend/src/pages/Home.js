import React, {useEffect,useState} from 'react';
import { useNavigate } from 'react-router-dom';
import {handleError, handleSuccess} from '../utils';
import { ToastContainer } from  'react-toastify'; 

function Home() {
  const [loggedInUser , setLoginUser] = useState('');
  const [products , setProducts] = useState([]);

  const navigate = useNavigate();


  useEffect(()=>{
    setLoginUser(localStorage.getItem('loggedInUser'))
  },[])

  const handleLogout = (e) => {
    localStorage.removeItem('token');
    localStorage.removeItem('loggedInUser');
    handleSuccess('User logged out')
    setTimeout(()=>{
      navigate('/login');
    },1000)


  }

const fetchproducts = async () => {
    try {
        const url = "http://localhost:8080/products";

        const token = localStorage.getItem('token');

        const response = await fetch(url, {
            method: 'GET',
            headers: {
                'Authorization': token
            }
        });

        const result = await response.json();

        console.log("API Response:", result);

        if (!response.ok) {
            handleError(result.message || 'Failed to fetch products');
            return;
        }

        if (Array.isArray(result)) {
            setProducts(result);
        } else {
            console.error("Expected an array but received:", result);
            setProducts([]);
        }

    } catch (err) {
        handleError(err.message);
    }
};

    useEffect(()=>{
      fetchproducts()
    },[])
  

  return (
    <div>
        <h1>{loggedInUser}</h1>
        <button onClick={handleLogout} className='button-63'>LogOut</button>
        <div>
              {
                products.map((item, index) => (
                  <ul key={index}>
                      <li>{item.name} : {item.price}</li>
                  </ul>
                  ))
                }

        </div>
        <ToastContainer />

    </div>
  )
}

export default Home;
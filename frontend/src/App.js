import logo from './logo.svg';
import './App.css';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect, useState } from 'react';
import SummaryApi from './common/index.js';
import Context from './context';
import { useDispatch } from 'react-redux';
import { setUserDetails } from './store/userSlice';

function App() {
  const dispatch = useDispatch()
  const [cartProductCount,setCartProductCount] = useState(0)

  const fetchUserDetails = async()=>{
      const dataResponse = await fetch(SummaryApi.current_user.url,{
        method : SummaryApi.current_user.method,
        credentials : 'include'
      })

      const dataApi = await dataResponse.json()

      if(dataApi.success){
        dispatch(setUserDetails(dataApi.data))
      }
  }

  const fetchUserAddToCart = async()=>{
    const dataResponse = await fetch(SummaryApi.addToCartProductCount.url,{
      method : SummaryApi.addToCartProductCount.method,
      credentials : 'include'
    })

    const dataApi = await dataResponse.json()

    setCartProductCount(dataApi?.data?.count)
  }

  useEffect(()=>{
    /**user Details */
    fetchUserDetails()
    /**user Details cart product */
    fetchUserAddToCart()

  },[])
  return (
    <>
      <Context.Provider value={{
          fetchUserDetails, // user detail fetch 
          cartProductCount, // current user add to cart product count,
          fetchUserAddToCart
      }}>
        <ToastContainer 
          position='top-center'
        />
        
        <Header/>
        <main className='min-h-[calc(100vh-120px)] pt-16'>
          <Outlet/>
        </main>
        <Footer/>
      </Context.Provider>
    </>
  );
}

export default App;













// import React, { useEffect, useState } from 'react';
// import { Outlet } from 'react-router-dom';
// import { ToastContainer, toast } from 'react-toastify'; // Import toast
// import { useDispatch } from 'react-redux';
// import { setUserDetails } from './store/userSlice';
// import SummaryApi from './common';
// import Context from './context';
// // UI Components
// import Header from './components/Header';
// import Footer from './components/Footer';

// function App() {
//   const dispatch = useDispatch();
//   const [cartProductCount, setCartProductCount] = useState(0);
//   const [loadingInitialData, setLoadingInitialData] = useState(true); // 🛑 Improvement 1

//   const fetchUserDetails = async () => {
//     try { // 🛑 Improvement 2: Added try/catch
//       const dataResponse = await fetch(SummaryApi.current_user.url, {
//         method: SummaryApi.current_user.method,
//         credentials: 'include'
//       });

//       const dataApi = await dataResponse.json();

//       if (dataApi.success) {
//         dispatch(setUserDetails(dataApi.data));
//         return true; // Return success status
//       }
//       return false;
//     } catch (error) {
//       // console.error("Error fetching user details:", error);
//       toast.error("Failed to connect to the server or load user session."); // Notify user
//       return false;
//     }
//   };

//   const fetchUserAddToCart = async () => {
//     try {
//       const dataResponse = await fetch(SummaryApi.addToCartProductCount.url, {
//         method: SummaryApi.addToCartProductCount.method,
//         credentials: 'include'
//       });

//       const dataApi = await dataResponse.json();

//       setCartProductCount(dataApi?.data?.count || 0);
//     } catch (error) {
//       // console.error("Error fetching cart count:", error);
//       // Optional: toast.error("Could not load cart items.");
//       setCartProductCount(0);
//     }
//   };

//   useEffect(() => {
//     // 🛑 Improvement 3: Chain execution and handle loading state
//     const initializeApp = async () => {
//         const userLoaded = await fetchUserDetails(); // Wait for user details
//         if (userLoaded) {
//             await fetchUserAddToCart(); // Fetch cart count only if user details succeeded
//         }
//         setLoadingInitialData(false); // End loading state
//     };
    
//     initializeApp();
//   }, []);

//   if (loadingInitialData) {
//     // Basic loading indicator during initial data fetch
//     return (
//         <div className="flex justify-center items-center min-h-screen text-xl font-semibold">
//             Loading Application...
//         </div>
//     );
//   }

//   return (
//     <>
//       <Context.Provider value={{
//         fetchUserDetails,
//         cartProductCount,
//         fetchUserAddToCart
//       }}>
//         <ToastContainer
//           position='top-center'
//         />

//         <Header />
//         <main className='min-h-[calc(100vh-120px)] pt-16'>
//           <Outlet />
//         </main>
//         <Footer />
//       </Context.Provider>
//     </>
//   );
// }

// export default App;
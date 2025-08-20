
import './App.css'
import Navbar from './Components/Navbar'
import Products from './Components/Products'
// import ChangeHeading from './Components/ChangeHeading'
// import Calculator from './Components/Calculator'
import { useState } from 'react'
import Vegetables from './Components/Vegetables'
import ContactForm from './Components/ContactForm/ContactForm'
import CounterWithReducer from './Components/CounterWithReducer'
import CounterComponent from './Components/CountReducer/counterComponent'



function App() {
  // const[isLoggedIn,setLoggedIn]= useState()
  // const[user, setUser]= useState(Aditi)

  return (
    <>
    <CounterComponent/>
    <CounterWithReducer/>

<ContactForm/>

    <Vegetables/>

{/* {isLoggedIn ? (
        <>
          <h1 className="redFont">User Logged In</h1>
          
        </>
      ) : (
        <>
        <h1 className="greenFont">Please Login</h1>
        
        </>
      )} */}
{/* <button onClick={()=>setIsLoggedIn(!isLoggedIn)}>
{isLoggedIn ? 'Logout':'Login'}
</button>
<h1 className={`${isLoggedIn ? 'purpleBlock':'blueBlock'}`}>Best Style In Focus</h1>
<h1>{isLoggedIn && <span>{user}</span>}</h1> */}
      
      <Navbar/>
      
      <Products
      prod={{
        name:"iPhone 17 Pro",
        brand:"Apple",
        price:"150000",
        inStock:"true",
        color:"pink",
        image:"https://www.shutterstock.com/image-vector/set-pink-apple-iphone-15-260nw-2367389283.jpg",
        
      }}
      
      />
      <Products
      prod={{
        name:"iPhone 17 Pro",
        brand:"Apple",
        price:"150000",
        inStock:"true",
        color:"white",
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnzttfYCfmW6iys1-zjPgymZkx_CvIgqKFkW9aPbB3x46wDfCACZ7cqZ-4Ozq4yMlF2JA&usqp=CAU",
        
      }}
      
      />
      <Products
      prod={{
        name:"iPhone 17 Pro",
        brand:"Apple",
        price:"150000",
        inStock:"true",
        color:"black",
        image:"https://www.mobileana.com/wp-content/uploads/2024/09/Apple-iPhone-16-Pro-Black-Titanium.webp",
        
      }}
      
      />
      <Products
      prod={{
        name:"iPhone 17 Pro",
        brand:"Apple",
        price:"150000",
        inStock:"true",
        color:"pink",
        image:"https://m-cdn.phonearena.com/images/articles/432991-image/iPhone-16-Pro-Max-natural.webp",
        
      }}
      
      
      />

      
      {/* <ChangeHeading />
<Calculator/> */}
  


    </>
  )
}

export default App

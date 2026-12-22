import {createBrowserRouter, RouterProvider} from 'react-router'
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import Signup from './components/Signup'
import Signin from './components/Signin'
import ContactUs from './components/ContactUs'



//routing config
const browserRouterObj = createBrowserRouter([
  {
    path:"/",
    element:<RootLayout />,
    children:[
      { path :"/",element:<Home />},
      { path :"/signup",element:<Signup />},
      { path :"/signin", element:<Signin />},
      { path:"/contact", element :<ContactUs />}
    ]
  }
])

function App() {
  return (
    <RouterProvider router={browserRouterObj} />
  )
}

export default App


// { path :"/",element :<Home />, children:[]}
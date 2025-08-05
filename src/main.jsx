import React from 'react'
import ReactDOM from 'react-dom/client'
// import App from './App.jsx'

// import App from './App'
import { Route, RouterProvider, createBrowserRouter, createRoutesFromElements } from 'react-router-dom'
import Login from './component/Login'
import Dashboard from "./component/Dashboard";
// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [
//       {
//         path: "",
//         element :<Login/>
//       },
//       {
//         path: "home",
//         element :<Home/>
//       }
//     ]
//   }
// ])
const router = createBrowserRouter(
  createRoutesFromElements(
    <Route>
      <Route>
        <Route path="/" exact element={<Login />} />
      </Route>
      <Route path="Dashboard" element={<Dashboard />} />
      {/* <Route exact path="/" render={() => <Redirect to="/home" />} /> */}
    </Route>
  )
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
    
  </React.StrictMode>,
)

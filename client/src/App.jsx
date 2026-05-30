// // import { BrowserRouter, Routes, Route } from 'react-router-dom';
// // import Home from './pages/Home';
// // import SignIn from './pages/SignIn';
// // import SignUp from './pages/SignUp';
// // import About from './pages/About';
// // import Profile from './pages/Profile';
// // import Header from './components/Header';
// // import PrivateRoute from './components/PrivateRoute';
// // import CreateListing from './pages/CreateListing';
// // import UpdateListing from './pages/UpdateListing';
// // import Listing from './pages/Listing';
// // import Search from './pages/Search';

// // export default function App() {
// //   return (
// //     <BrowserRouter>
// //     <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-gray-900 text-white">

// //       <Header />
// //       <Routes>
// //         <Route path='/' element={<Home />} />
// //         <Route path='/sign-in' element={<SignIn />} />
// //         <Route path='/sign-up' element={<SignUp />} />
// //         <Route path='/about' element={<About />} />
// //         <Route path='/search' element={<Search />} />
// //         <Route path='/listing/:listingId' element={<Listing />} />

// //         <Route element={<PrivateRoute />}>
// //           <Route path='/profile' element={<Profile />} />
// //           <Route path='/create-listing' element={<CreateListing />} />
// //           <Route
// //             path='/update-listing/:listingId'
// //             element={<UpdateListing />}
// //           />
// //         </Route>
// //       </Routes>
// //       </div>
// //     </BrowserRouter>
// //   );
// // }


// import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import Home from './pages/Home';
// import SignIn from './pages/SignIn';
// import SignUp from './pages/SignUp';
// import About from './pages/About';
// import Profile from './pages/Profile';
// import Header from './components/Header';
// import PrivateRoute from './components/PrivateRoute';
// import CreateListing from './pages/CreateListing';
// import UpdateListing from './pages/UpdateListing';
// import Listing from './pages/Listing';
// import Search from './pages/Search';
// import AdminDashboard from './pages/AdminDashboard';
// import PricingCurve from './pages/PricingCurve';

// export default function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-gray-900 text-white">
//         <Header />
//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/sign-in' element={<SignIn />} />
//           <Route path='/sign-up' element={<SignUp />} />
//           <Route path='/about' element={<About />} />
//           <Route path='/search' element={<Search />} />
//           <Route path='/listing/:listingId' element={<Listing />} />
//           <Route path='/pricing-curve' element={<PricingCurve />} />

//           <Route element={<PrivateRoute />}>
//             <Route path='/profile' element={<Profile />} />
//             <Route path='/create-listing' element={<CreateListing />} />
//             <Route path='/update-listing/:listingId' element={<UpdateListing />} />
//             {/* Admin & Manager dashboard — also guarded by role check inside the component */}
//             <Route path='/dashboard' element={<AdminDashboard />} />
//           </Route>
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import About from './pages/About';
import Profile from './pages/Profile';
import Header from './components/Header';
import PrivateRoute from './components/PrivateRoute';
import CreateListing from './pages/CreateListing';
import UpdateListing from './pages/UpdateListing';
import Listing from './pages/Listing';
import Search from './pages/Search';
import AdminDashboard from './pages/AdminDashboard';
import PricingCurve from './pages/PricingCurve';
import Sightseeing from './pages/Sightseeing';
import MyTrips from './pages/Mytrips';
import Blog from './pages/Blog';
import BlogPost from './pages/Blogpost';
import CreateBlog from './pages/Createblog';
import PropertyDocs from './pages/PropertyDocs';
import Chatbot from './components/Chatbot';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-black via-slate-900 to-gray-900 text-white">
        <Header />
        <Routes>
          <Route path='/'                   element={<Home />} />
          <Route path='/sign-in'            element={<SignIn />} />
          <Route path='/sign-up'            element={<SignUp />} />
          <Route path='/about'              element={<About />} />
          <Route path='/search'             element={<Search />} />
          <Route path='/listing/:listingId' element={<Listing />} />
          <Route path='/pricing-curve'      element={<PricingCurve />} />
          <Route path='/sightseeing'        element={<Sightseeing />} />
          <Route path='/blog'               element={<Blog />} />
          <Route path='/blog/:slug'         element={<BlogPost />} />

          <Route element={<PrivateRoute />}>
            <Route path='/profile'                        element={<Profile />} />
            <Route path='/create-listing'                 element={<CreateListing />} />
            <Route path='/update-listing/:listingId'      element={<UpdateListing />} />
            <Route path='/dashboard'                      element={<AdminDashboard />} />
            <Route path='/my-trips'                       element={<MyTrips />} />
            <Route path='/blog/create'                    element={<CreateBlog />} />
            <Route path='/blog/edit/:id'                  element={<CreateBlog />} />
            <Route path='/property-docs/:listingId'       element={<PropertyDocs />} />
          </Route>
        </Routes>
        {/* Global floating chatbot — no property context on non-listing pages */}
        <Chatbot />
      </div>
    </BrowserRouter>
  );
}
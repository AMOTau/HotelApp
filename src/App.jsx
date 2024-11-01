import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import LandingPage from "./components/LandingPage";
import Suites from "./components/Suites";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import SignUp from "./components/SignUp";
import SignIn from "./components/SignIn";
import ForgotPassword from "./components/ForgotPassword";
import SuperiorRooms from "./components/SuperiorRooms";
import SingleRooms from "./components/SingleRooms";
import DoubleRooms from "./components/DoubleRooms";
import FamilyRooms from "./components/FamilyRooms";
import BookingDetails from "./components/BookingDetails";
import TermsAndConditions from "./components/TermsAndConditions";
import Policy from "./components/Policy";
import SuitesEdit from "./components/SuitesEdit";
import SuperiorEdit from "./components/SuperiorEdit";
import FamilyEdit from "./components/FamilyEdit";
import SingleEdit from "./components/SingleEdit";
import DoubleEdit from "./components/DoubleEdit";
import AccountHolder from "./components/AccountHolder";
import BookingHistory from "./components/BookingHistory";
import Favorites from "./components/Favorites";
import ReviewsList from "./components/ReviewsList";
import EditProfile from "./components/EditProfile";
import RoomDetails from './components/RoomDetails';
import SuccessfulPayment from "./components/SuccessfulPayment";
import { AuthProvider } from "./context/authContext";
import ProtectedRoute from "./context/authContext/ProtectedRoute";



function App() {
  
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/suites" element={<Suites />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/signIn" element={<SignIn />} />
          <Route path="/reset" element={<ForgotPassword />} />
          <Route path="/superiorRooms" element={<SuperiorRooms />} />
          <Route path="/singleRooms" element={<SingleRooms />} />
          <Route path="/doubleRooms" element={<DoubleRooms />} />
          <Route path="/familyRooms" element={<FamilyRooms />} />
          <Route path="/editProfile" element={<ProtectedRoute><EditProfile /></ProtectedRoute>} />
          <Route path="/successfulPayment" element={<ProtectedRoute><SuccessfulPayment /></ProtectedRoute>} />
          <Route
            path="/bookingDetails"
            element={
              <ProtectedRoute>
                <BookingDetails />
              </ProtectedRoute>
            }
          />
          <Route path="/termsAndConditions" element={<TermsAndConditions />} />
          <Route path="/policy" element={<Policy />} />
          <Route
            path="/bookingHistory"
            element={
              <ProtectedRoute>
                <BookingHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/favorites"
            element={
              <ProtectedRoute>
                <Favorites />
              </ProtectedRoute>
            }
          />
          <Route path="/room/:roomType/:roomId" element={<RoomDetails />} />
          <Route path="/reviewsList" element={<ReviewsList />} />
          <Route
            path="/suitesEdit"
            element={
              <ProtectedRoute>
                <SuitesEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/superiorEdit"
            element={
              <ProtectedRoute>
                <SuperiorEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/singleEdit"
            element={
              <ProtectedRoute>
                <SingleEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/doubleEdit"
            element={
              <ProtectedRoute>
                <DoubleEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/familyEdit"
            element={
              <ProtectedRoute>
                <FamilyEdit />
              </ProtectedRoute>
            }
          />
          <Route
            path="/accountHolder"
            element={
              <ProtectedRoute>
                <AccountHolder />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
  
}

export default App;

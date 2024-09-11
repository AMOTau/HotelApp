import "./App.css";
import AddItem from "./components/AddItem";
import ViewItems from "./components/ViewItems";
import EditItem from "./components/EditItem";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import ProtectedRoute from "./utils/ProtectedRoute";
import ItemDetails from "./components/ItemDetails";
import Logout from "./components/Logout";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./utils/AuthContext";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="App">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/forms" element={<Login />} />
            <Route path="/logout" element={<Logout />} />
            <Route
              path="/addItems"
              element={
                <ProtectedRoute>
                  <AddItem />
                </ProtectedRoute>
              }
            />
            <Route
              path="/viewItems"
              element={
                <ProtectedRoute>
                  <ViewItems />
                </ProtectedRoute>
              }
            />
            <Route
              path="/editItems"
              element={
                <ProtectedRoute>
                  <EditItem />
                </ProtectedRoute>
              }
            />
            <Route
              path="/itemDetails"
              element={
                <ProtectedRoute>
                  <ItemDetails />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;

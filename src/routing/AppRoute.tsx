import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../feature/login/screen/login";
import Product from "../feature/product/screen/product";
import ProtectedRoute from "./ProtectedRoute";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/product" element={<ProtectedRoute>
                <Product />
            </ProtectedRoute>} 
            />
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      );
}
 
export default AppRoutes;


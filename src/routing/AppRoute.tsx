import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../feature/login/screen/login";
import Product from "../feature/product/screen/product";
import ProtectedRoute from "./ProtectedRoute";
import Layout from "../core/layout/Layout";
import User from "../feature/User/screen/User";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
                <Route path="/product" element={<Product />} />
                <Route path="/user" element={<User />} />
            </Route>
            <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      );
}
 
export default AppRoutes;


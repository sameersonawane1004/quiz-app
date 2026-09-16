
import { Navigate } from "react-router-dom";
import {isAuthenticated} from "../utils/auth";


const ProtectedRoute = ({ children }) => {


    // User is not logged in
    if (!isAuthenticated()) {
        return <Navigate to="/" replace />;
    }

    // User is logged in
    return children;
};

export default ProtectedRoute;


import { Outlet, useLocation } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {

    const location = useLocation();

    // Landing page should NOT show Navbar
    const isLandingPage = location.pathname === "/";

    return (
        <>
            {!isLandingPage && <Navbar />}

            <main>
                <Outlet />
            </main>
        </>
    );
};

export default Layout;


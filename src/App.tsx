import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing";
import Footer from "./components/Footer";
import Login from "./pages/auth/Login";
import Signup from "./pages/auth/Signup";
import OAuthCallback from "./pages/auth/OAuthCallback";
import Courses from "./pages/Courses";

function App() {
    return (
        <div className="flex flex-col min-h-screen">
            <main className="flex-1">
                <Navbar />
                <Routes>
                    <Route path="/" element={<Landing />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/signup" element={<Signup />} />
                    <Route path="/oauth-callback" element={<OAuthCallback />} />
                    <Route path="/courses" element={<Courses />} />
                </Routes>
            </main>

            <Footer />
        </div>
    );
}

export default App;

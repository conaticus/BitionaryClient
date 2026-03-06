import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <div className="bg-background p-6 flex justify-center space-x-10 text-lg text-white">
        <Link to="/courses">Courses</Link>
        <Link to="/code-reviews">Code Reviews</Link>
        <Link to="/resources">Resources</Link>
        <Link to="/terms-and-conditions">Terms and Conditions</Link>
        <Link to="/privacy-policy">Privacy Policy</Link>
    </div>
  )
}

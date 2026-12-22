import { NavLink, Link } from "react-router";

function Navbar() {

  const linkStyle = ({isActive})=>isActive ? "text-amber-600 font-bold" : "text-grey-600"

  return (
    <nav className="flex items-center justify-between px-6 py-4">
      <Link to="/" className="text-xl font-bold">
        MyApp
      </Link>
      <div className="flex gap-6">
        <NavLink to="/" className={linkStyle}>Home</NavLink>
        <NavLink to="/signup" className={linkStyle}>Signup</NavLink>
        <NavLink to="/signin" className={linkStyle}>Signin</NavLink>
        <NavLink to="/contact" className={linkStyle}>ContactUs</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;

// <NavLink href="">Link</NavLink>

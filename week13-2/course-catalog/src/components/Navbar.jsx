import { NavLink } from 'react-router-dom';

function Navbar() {
  return (
    <nav>
      <h2>Course Catalog</h2>

      <div>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/courses">Courses</NavLink>
        <NavLink to="/about">About</NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
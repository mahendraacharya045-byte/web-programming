
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="home-page">
      <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>
      <h1>Welcome to Course Catalog!</h1>

      <p>
        Discover interesting courses and explore
        your learning opportunities.
      </p>

      <div className="home-links">
        <Link to="/courses">Explore Courses</Link>
        <Link to="/about">About Us</Link>
      </div>
      <div className="home-note">
        <span>01</span><p>Explore curated classes, meet the instructors, and plan your next semester.</p>
      </div>
    </div>
  );
}

export default Home;

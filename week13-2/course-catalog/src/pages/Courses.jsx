
import { Link } from 'react-router-dom';
import courses from '../courses';

function Courses() {
  return (
    <div className="courses-page">
      <span className="eyebrow">COURSE DIRECTORY</span>
      <h1>Available Courses</h1>
      <p>Explore our available courses below.</p>

      <div className="course-grid">{courses.map((course) => (
        <div className="course-card" key={course.id}>
          <span className="course-number">COURSE {String(course.id).padStart(2, '0')}</span>
          <h2>{course.title}</h2>

          <p><span>Instructor</span>{course.instructor}</p>
          <p><span>Credits</span>{course.credits}</p>

          <Link to={`/courses/${course.id}`}>
            View Details →
          </Link>
        </div>
      ))}</div>
    </div>
  );
}

export default Courses;

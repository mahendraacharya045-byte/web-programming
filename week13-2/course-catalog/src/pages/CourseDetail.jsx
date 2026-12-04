
import { useParams, Link } from 'react-router-dom';
import courses from '../courses';

function CourseDetail() {
  const { id } = useParams();

  const course = courses.find(
    (course) => course.id === Number(id)
  );

  if (!course) {
    return (
      <div className="detail-page">
        <h2>Course not found!</h2>
        <Link to="/courses">Back to Courses</Link>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <h1>{course.title}</h1>

      <div className="detail-card">
        <h2>Course Information</h2>

        <p><strong>Course ID:</strong> {course.id}</p>
        <p><strong>Instructor:</strong> {course.instructor}</p>
        <p><strong>Credits:</strong> {course.credits}</p>

        <Link to="/courses">← Back to Courses</Link>
      </div>
    </div>
  );
}

export default CourseDetail;

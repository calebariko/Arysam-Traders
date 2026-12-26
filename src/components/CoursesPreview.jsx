import { Link } from "react-router";
import { courses } from "../data/courses";
import CourseBook from "./CourseBook";
import SectionTitle from "./SectionTitle";

function CourseFeature({ course, title }) {
  return (
    <div className="courses__item">
      {title}

      <CourseBook course={course} />

      <div className="courses__text">
        <p className="courses__kicker">{course.type}</p>
        <h3 className="courses__name">{course.name}</h3>
        <p className="courses__subtitle">{course.subtitle}</p>
        <p className="courses__desc">{course.description}</p>
        <ul className="courses__facts" role="list">
          <li className="courses__fact">{course.lessons.length} lessons</li>
          <li className="courses__fact">{course.bonuses.length} bonuses</li>
        </ul>
        <Link to={course.to} className="courses__btn">
          View the course
        </Link>
      </div>
    </div>
  );
}

function CoursesPreview() {
  return (
    <section className="courses" id="courses" aria-labelledby="courses-title">
      <div className="courses__inner">
        {courses.map((course, index) => (
          <CourseFeature
            key={course.id}
            course={course}
            title={
              index === 0 && (
                <SectionTitle id="courses-title" className="courses__title">
                  Courses
                </SectionTitle>
              )
            }
          />
        ))}
      </div>
    </section>
  );
}

export default CoursesPreview;
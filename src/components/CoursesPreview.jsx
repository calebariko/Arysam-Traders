import { Link } from "react-router";
import { courses } from "../data/courses";
import useTilt from "../hooks/useTilt";
import SectionTitle from "./SectionTitle";

// Each course is its own component so that each book gets its own tilt
function CourseFeature({ course, title }) {
  const stageRef = useTilt();

  return (
    <div className="courses__item">
      {title}

      <div className="courses__stage" ref={stageRef}>
        <div className="courses__book">
          <img
            className="courses__cover"
            src={course.cover}
            alt={course.coverAlt}
            width="720"
            height="1040"
            loading="lazy"
          />
          <span className="courses__spine" aria-hidden="true" />
        </div>
      </div>

      <div className="courses__text">
        <p className="courses__kicker">{course.type}</p>
        <h3 className="courses__name">{course.name}</h3>
        <p className="courses__desc">{course.description}</p>
        <ul className="courses__facts">
          {course.facts.map((fact) => (
            <li key={fact} className="courses__fact">
              {fact}
            </li>
          ))}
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
              // the section title sits beside the first book only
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
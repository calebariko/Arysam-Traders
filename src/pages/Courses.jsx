import { Link } from "react-router";
import CourseBook from "../components/CourseBook";
import PackageCard from "../components/PackageCard";
import RevealItem from "../components/RevealItem";
import SectionTitle from "../components/SectionTitle";
import { courses, packages } from "../data/courses";

function Courses() {
  return (
    <div className="course">
      <header className="course__header">
        <h1 className="title course__title">Courses</h1>
        <p className="course__lead">
          See what the course covers, then choose a package.
        </p>
      </header>

      {courses.map((course) => (
        <article
          key={course.id}
          className="course__item"
          aria-labelledby={`${course.id}-name`}
        >
          <div className="course__hero">
            <CourseBook course={course} loading="eager" />

            <div className="course__intro">
              <p className="courses__kicker">{course.type}</p>
              <h2 className="course__name" id={`${course.id}-name`}>
                {course.name}
              </h2>
              <p className="courses__subtitle">{course.subtitle}</p>
              <p className="courses__desc">{course.description}</p>
              <ul className="courses__facts" role="list">
                <li className="courses__fact">
                  {course.lessons.length} lessons
                </li>
                <li className="courses__fact">
                  {course.bonuses.length} bonuses
                </li>
              </ul>
              <Link to="#packages" className="course__cta">
                See packages
              </Link>
            </div>
          </div>

          <section
            className="course__learn"
            aria-labelledby={`${course.id}-learn`}
          >
            <SectionTitle id={`${course.id}-learn`} className="course__heading">
              What you&apos;ll learn
            </SectionTitle>

            <ol className="course__lessons" role="list">
              {course.lessons.map((lesson, index) => (
                <RevealItem
                  key={lesson}
                  className="course__lesson"
                  delay={index * 0.08}
                >
                  {lesson}
                </RevealItem>
              ))}
            </ol>

            <div className="course__bonus">
              <h3 className="course__bonus-title">Bonuses</h3>
              <ul className="course__bonus-list" role="list">
                {course.bonuses.map((bonus) => (
                  <li key={bonus} className="course__bonus-item">
                    {bonus}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </article>
      ))}

      <section
        className="packages"
        id="packages"
        aria-labelledby="packages-title"
      >
        <SectionTitle id="packages-title" className="course__heading">
          Packages
        </SectionTitle>
        <ul className="packages__grid" role="list">
          {packages.map((item, index) => (
            <PackageCard key={item.id} {...item} delay={index * 0.08} />
          ))}
        </ul>
      </section>
    </div>
  );
}

export default Courses;

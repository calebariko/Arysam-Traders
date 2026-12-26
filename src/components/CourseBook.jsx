import useTilt from "../hooks/useTilt";

function CourseBook({ course, loading = "lazy" }) {
  const stageRef = useTilt();

  return (
    <div className="courses__stage" ref={stageRef}>
      <div className="courses__book">
        <img
          className="courses__cover"
          src={course.cover}
          alt={course.coverAlt}
          width="720"
          height="1040"
          loading={loading}
        />
        <span className="courses__spine" aria-hidden="true" />
      </div>
    </div>
  );
}

export default CourseBook;
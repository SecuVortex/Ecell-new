import teamData from "@/data/team-councils.json";

const { mentors: MENTORS } = teamData;

export default function Mentors() {
  return (
    <section id="mentors" className="section band--cast">
      <div className="container">
        <div className="section-head">
          <h2>Faculty mentors</h2>
          <p className="lead text-ink-2">
            Academic patrons and mentors guiding E-Cell GLAU operations and student ventures.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {MENTORS.map((mentor) => (
            <article key={mentor.name} className="plate flex flex-col gap-4">
              <figure
                className="photo-frame aspect-[4/4.5] w-full overflow-hidden"
                data-slot={`mentor-${mentor.name.toLowerCase().replace(/\W+/g, "-")}`}
                data-alt={mentor.name}
              >
                <img
                  src={mentor.image}
                  alt={mentor.name}
                  width={540}
                  height={600}
                />
              </figure>
              <div>
                <h3 className="uppercase text-xl text-ink">{mentor.name}</h3>
                <p className="mt-1 text-sm font-medium text-ink-2">
                  {mentor.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

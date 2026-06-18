import member1 from "../assets/images/team_member_1.png";
import member2 from "../assets/images/team_member_2.png";
import member3 from "../assets/images/team_member_3.png";
import member4 from "../assets/images/team_member_4.png";

const teamMembers = [
  {
    id: 1,
    image: member1,
    name: "JOHNATHAN TYLER",
    role: "Founder & Head Chef"
  },
  {
    id: 2,
    image: member2,
    name: "WADE WARREN",
    role: "Sous Chef"
  },
  {
    id: 3,
    image: member3,
    name: "JHON DOE",
    role: "Fast Food Chef"
  },
  {
    id: 4,
    image: member4,
    name: "ALEX COAL",
    role: "Senior Chef"
  }
];

function Team() {
  return (
    <section id="team" className="w-full bg-white px-8 py-20">

      {/* Title */}
      <h2 className="text-5xl font-bold text-center mb-6">
        OUR TEAM
      </h2>


      {/* Description */}
      <p className="text-center text-gray-600 max-w-3xl mx-auto mb-12">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Magni aliquid ipsam repudiandae saepe nulla a architecto vero odit iusto aut.
      </p>


      {/* Team Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
        {teamMembers.map((member) => (
          <div key={member.id} className="flex flex-col items-center">
            <img
              src={member.image}
              className="w-48 h-48 object-cover rounded-full mb-4"
            />
            <h3 className="font-semibold text-lg">
              {member.name}
            </h3>
            <p className="text-gray-500">
              {member.role}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default Team;
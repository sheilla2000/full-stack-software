interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  github?: string;
}

const member: CohortMember = {
  name: "Sheela Sheela",
  location: "Garissa, Kenya",
  goals: [
    "Learn Full Stack Software Engineering",
    "Build real projects",
    "Get a tech job"
  ],
  github: "sheilla2000",
};

function introduceCohortMember(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduceCohortMember(member));
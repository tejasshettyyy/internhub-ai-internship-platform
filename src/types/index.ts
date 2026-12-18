export type Internship = {
  id: string; company: string; role: string; category: string; location: string;
  mode: "Remote" | "Hybrid" | "On-site"; stipend: string; duration: string;
  skills: string[]; description: string; posted: string; featured?: boolean;
};
export type ApplicationStatus = "Applied" | "Shortlisted" | "Interview" | "Selected" | "Rejected";
export type Application = { id: string; internshipId: string; role: string; company: string; appliedAt: string; status: ApplicationStatus };

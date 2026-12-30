import { Directory } from "@/components/team/Directory";
import { currentTeam } from "@/content/execom";
export const metadata = {
  title: "Execom " + currentTeam.year,
  description: "Meet the current executive committee of μLearn GCE Kannur.",
};
export default function TeamPage() {
  return <Directory team={currentTeam} />;
}

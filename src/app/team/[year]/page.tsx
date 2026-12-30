import { notFound } from "next/navigation";
import { Directory } from "@/components/team/Directory";
import { committees, findTeam } from "@/content/execom";

type Props = { params: Promise<{ year: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return committees.map((t) => ({ year: String(t.year) }));
}
export async function generateMetadata({ params }: Props) {
  const team = findTeam((await params).year);
  if (!team) notFound();
  return {
    title: "Execom " + team.year,
    description:
      "The " + team.year + " executive committee of μLearn GCE Kannur.",
  };
}
export default async function TeamYearPage({ params }: Props) {
  const team = findTeam((await params).year);
  if (!team) notFound();
  return <Directory team={team} />;
}

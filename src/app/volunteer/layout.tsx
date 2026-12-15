import { VolunteerNav } from "@/components/volunteer/Sub";

export default function VolunteerLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <VolunteerNav />
      {children}
    </>
  );
}

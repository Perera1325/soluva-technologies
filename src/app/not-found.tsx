import Link from "next/link";
import { Robot } from "@/components/Robot";

export default function NotFound() {
  return (
    <div className="bg-navy text-center text-white">
      <div className="wrap flex flex-col items-center py-20">
        <Robot name="solu" className="w-52" />
        <h1 className="mt-4 text-4xl">That page was not found</h1>
        <p className="mt-3 text-slate-300">The address may be wrong, or the page may have moved.</p>
        <Link href="/" className="btn btn-primary mt-8">Go to the home page</Link>
      </div>
    </div>
  );
}

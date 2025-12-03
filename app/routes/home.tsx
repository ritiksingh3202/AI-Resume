import Navbar from "~/components/Navbar";
import type { Route } from "./+types/home";
import { resumes } from "~/constants";
import ResumeCard from "~/components/ResumeCard";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />
    <section className="main-section" >
      <div className="page-heading">
        <h1>Track Your Applications & Resume Ratings</h1>
        <h2>Review your submissions and check AI-powered feedbacks.</h2>
      </div>
    </section>

    {resumes.length > 0 && (
      <div />
    )}

    <div className="resumes-section">

    </div>

    {resumes.map((resume) => (
      <div key={resume.id}>
        {/* <h1>{resume.jobTitle}</h1> */}
        <ResumeCard resume={resume} />
      </div>
    ))}
  </main>;
}

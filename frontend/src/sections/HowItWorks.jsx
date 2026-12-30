import { Link } from "react-router-dom";
import { useAssessmentCompleted } from "../lib/assessmentCompletion";

const steps = [
  {
    num: "1",
    img: "/images/step-assess.webp",
    imgAlt: "Consultant walking a business owner through assessment findings and security score",
    title: "Assess",
    desc: "Start with the 10-question Business Technology Assessment. See your score and biggest gap on screen before any form.",
  },
  {
    num: "2",
    img: "/images/step-schedule.webp",
    imgAlt: "Business owner on a discovery call from his office, calendar open",
    title: "Review",
    desc: "Review the snapshot with our team. We verify what the online assessment cannot tell you and sequence what matters first.",
  },
  {
    num: "3",
    img: "/images/step-implement.webp",
    imgAlt: "Veracity team rolling out the new setup while the owner watches with relief",
    title: "Implement",
    desc: "Receive a customized technology blueprint aligned to your business objectives. We handle the transition, you focus on growth.",
  },
];

export default function HowItWorks() {
  // The discovery call button only renders after the visitor has
  // completed an assessment or submitted a form.
  const completed = useAssessmentCompleted();

  return (
    <section
      id="how-it-works"
      data-testid="how-it-works-section"
      aria-label="Three-step process to get started with Veracity Technologies managed IT services"
      className="py-14 lg:py-20 bg-[#16283f] relative overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#0077B3] mb-4">Getting Started</p>
          <h2
            data-testid="how-it-works-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4"
            style={{ fontFamily: "Outfit" }}
          >
            3 Steps to Better IT
          </h2>
          <p className="text-[#94a8be] text-base max-w-xl mx-auto">
            No long contracts. No surprises. Just a clear path from where you are to where you should be.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
          {/* Connecting path behind the step cards on desktop */}
          <div className="hidden md:block absolute top-24 left-[18%] right-[18%] border-t-2 border-dashed border-[#0077B3]/40" aria-hidden="true" />
          {steps.map((step, i) => (
            <div
              key={step.num}
              data-testid={`step-${i}`}
              className="relative text-center group bg-white/[0.04] border border-white/10 rounded-lg overflow-hidden"
            >
              <div className="relative">
                <img src={step.img} alt={step.imgAlt} loading="lazy" width={800} height={600} className="w-full h-44 object-cover" />
                <span className="stat-number absolute -bottom-5 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#0077B3] text-white text-lg flex items-center justify-center border-2 border-[#16283f]">{step.num}</span>
              </div>
              <div className="px-6 pt-9 pb-6">
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "Outfit" }}>{step.title}</h3>
                <p className="text-[#94a8be] text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          {!completed && (
            <>
              <p className="text-white font-semibold text-base mb-4">Start with your score.</p>
              <Link
                data-testid="how-it-works-assessment-cta"
                to="/business-technology-assessment#start"
                className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-md font-semibold px-8 h-12 inline-flex items-center justify-center"
              >
                Start Your Business Technology Assessment
              </Link>
            </>
          )}
          {completed && (
            <>
              <p className="text-white font-semibold text-base mb-4">Wish to learn more?</p>
              <Link
                data-testid="how-it-works-cta"
                to="/discovery-call"
                className="bg-[#0077B3] hover:bg-[#005f8f] text-white rounded-md font-semibold px-8 h-12 inline-flex items-center justify-center"
              >
                Book a Discovery Call
              </Link>
            </>
          )}
          <p className="text-[#94a8be]/60 text-xs mt-3">Or call (952) 941-7333</p>
        </div>
      </div>
    </section>
  );
}

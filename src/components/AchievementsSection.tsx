import { Trophy, Award, Star } from "lucide-react";
import certOne from "../assets/certi_page-0001.jpg";
import certTwo from "../assets/WhatsApp Image 2026-04-08 at 10.47.30.jpeg";
import certThree from "../assets/WhatsApp Image 2026-04-08 at 10.48.27.jpeg";

const certifications = [
  {
    title: "VEXORA 26 National level Hackthon",
    issuer: "SIT, Chennai",
    imageSrc: certOne,
  },
  {
    title: "Emerge 2k26",
    issuer: "JITD, Davangere",
    imageSrc: certTwo,
  },
  {
    title: "Python for Data Science",
    issuer: "NPTEL ONLINE CERTIFICATION",
    imageSrc: certThree,
  },
];

const AchievementsSection = () => {
  return (
    <section id="achievements" className="py-24">
      <div className="section-container">
        <div className="flex items-center gap-3 mb-2">
          <Trophy className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-primary uppercase tracking-wider">Achievements</span>
        </div>
        <h2 className="section-heading">Milestones</h2>
        <p className="section-subheading">Recognitions and accomplishments along the way.</p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="glass-card flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Award className="h-6 w-6 text-accent" />
            </div>
            <div>
              <h3 className="font-heading font-semibold mb-1">Technical Knockout — Runner-up</h3>
              <p className="text-sm text-muted-foreground">
                Secured runner-up position in the Technical Knockout competition held at Jain Institution, showcasing analytical and technical skills.
              </p>
            </div>
          </div>

          <div className="glass-card flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
              <Star className="h-6 w-6 text-primary" />
            </div>
            <div>
              <h3 className="font-heading font-semibold mb-1">Active Project Contributor</h3>
              <p className="text-sm text-muted-foreground">
                Active participant in technical and data-related projects, continuously building practical skills through hands-on experience.
              </p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="mt-16">
          <div className="flex items-center gap-3 mb-6">
            <Award className="h-5 w-5 text-accent" />
            <h3 className="font-heading text-xl font-semibold">Certifications</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert) => (
              <div key={cert.title} className="glass-card border border-border hover:border-primary/30 overflow-hidden">
                <div className="h-44 overflow-hidden bg-muted">
                  <img
                    src={cert.imageSrc}
                    alt={cert.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="p-4 text-center">
                  <h4 className="font-heading font-semibold text-base mb-1">{cert.title}</h4>
                  <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;

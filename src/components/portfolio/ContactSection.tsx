import { motion } from "framer-motion";
import { ArrowRight, FileDown, Github, Linkedin, Mail } from "lucide-react";
import { Button } from "../ui/button";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 lg:py-32 relative bg-secondary/30">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          {/* Section header */}
          <div className="mb-12">
            <span className="text-primary font-mono text-lg tracking-wider uppercase mb-4 block">
              Get In Touch
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
              Let's Build Something <span className="text-gradient">Great</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              I'm currently open to new opportunities where I can lead frontend
              teams, architect scalable solutions, and make a meaningful impact.
              Whether you're a recruiter, hiring manager, or founder—I'd love to
              connect.
            </p>
          </div>

          {/* CTA Cards */}
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            {/* Email */}
            <motion.a
              href="mailto:akshaymalik185@gmail.com"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Mail className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Email Me</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Direct conversation
              </p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Send Email <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            {/* LinkedIn */}
            <motion.a
              href="https://www.linkedin.com/in/akshaymalik2"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Linkedin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">LinkedIn</h3>
              <p className="text-sm text-muted-foreground mb-3">
                Professional profile
              </p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                Connect <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>

            {/* GitHub */}
            <motion.a
              href="#"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="card-gradient p-6 rounded-2xl border border-border/50 hover:border-primary/50 transition-all duration-300 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                <Github className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">GitHub</h3>
              <p className="text-sm text-muted-foreground mb-3">View my code</p>
              <span className="text-primary text-sm font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                View Profile <ArrowRight className="w-4 h-4" />
              </span>
            </motion.a>
          </div>

          {/* Quick facts for recruiters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="card-gradient p-8 rounded-2xl border border-border/50 max-w-2xl mx-auto"
          >
            <h3 className="font-semibold text-gradient text-lg mb-4">
              Quick Facts for Recruiters
            </h3>
            <div className="grid sm:grid-cols-2 gap-4 text-left text-sm">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  <span className="text-foreground">Experience:</span> 5.5+
                  years
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  <span className="text-foreground">Current Level:</span> SDE-II
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  <span className="text-foreground">Location:</span> Dehradun,
                  India
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-muted-foreground">
                  <span className="text-foreground">Domains:</span> FinTech,
                  IoT, Enterprise
                </span>
              </div>
            </div>
            <div>
              <Button variant="heroOutline" size="lg" asChild>
                <a
                  href="/Akshay_Malik_Senior_Frontend_Engineer.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 mt-6 text-primary"
                >
                  <FileDown className="w-6 h-6" />
                  <span>Download Resume</span>
                </a>
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;

import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Zap, BarChart3, Users, Lightbulb, Award } from "lucide-react";
import { motion } from "framer-motion";

/**
 * DESIGN PHILOSOPHY: Minimalist Technical Elegance
 * - Extreme clarity through reduction
 * - Monochromatic base with surgical purple-blue accents (#6366F1)
 * - Generous whitespace as primary design element
 * - Sharp, precise typography hierarchy
 * - Asymmetric layouts with floating depth
 */

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Header */}
      <nav className="sticky top-0 z-50 border-b border-border bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="text-2xl font-bold text-foreground">Intervue</div>
          <div className="hidden md:flex gap-8 items-center">
            <a href="#why" className="text-sm text-muted-foreground hover:text-foreground transition">
              Why Intervue?
            </a>
            <a href="#products" className="text-sm text-muted-foreground hover:text-foreground transition">
              Products
            </a>
            <a href="#solutions" className="text-sm text-muted-foreground hover:text-foreground transition">
              Solutions
            </a>
            <a href="#impact" className="text-sm text-muted-foreground hover:text-foreground transition">
              Impact
            </a>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              Login
            </Button>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Request demo
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left: Text Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-foreground">
                  Save your{" "}
                  <span className="text-primary">Engineering</span>
                  <br />
                  Bandwidth
                </h1>
                <p className="text-lg text-muted-foreground max-w-md leading-relaxed">
                  We handle the interviews so your tech teams can focus on building innovation.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Request demo <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline">
                  Learn more
                </Button>
              </div>

              {/* Trust Signals */}
              <div className="space-y-6 pt-8 border-t border-border">
                <div className="text-sm text-muted-foreground">Trusted by leading companies</div>
                <div className="grid grid-cols-3 gap-6">
                  <div>
                    <div className="text-2xl font-bold text-foreground">2.5x</div>
                    <div className="text-sm text-muted-foreground">faster hiring</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">83%</div>
                    <div className="text-sm text-muted-foreground">bandwidth saved</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-foreground">4.3/5</div>
                    <div className="text-sm text-muted-foreground">candidate rating</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right: UI Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-border">
                <img
                  src="https://d2xsxph8kpxj0f.cloudfront.net/310519663648737025/ZQiqCmVTdvLbesCq6VxUbi/interview-ui-mockup-B83964xk5DhjPMxRHCUwAp.webp"
                  alt="Premium Interview UI"
                  className="w-full h-auto"
                />
              </div>
              {/* Floating accent */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-full blur-3xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our products</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Comprehensive support for your entire hiring process. Intervue combines human expertise with technology to seamlessly integrate into your process.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Zap,
                title: "AI Screen",
                description: "AI-Based Candidate Screening: Hygiene and Technical Checks",
              },
              {
                icon: Users,
                title: "Interview as a Service",
                description: "Save 80% time on initial rounds and speed up hiring",
              },
              {
                icon: BarChart3,
                title: "Insights",
                description: "Get Insights to Improve and optimise sourcing",
              },
            ].map((product, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group p-8 rounded-xl border border-border bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition">
                  <product.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{product.title}</h3>
                <p className="text-muted-foreground">{product.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Intervue Section */}
      <section id="why" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Why Intervue?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">We simplify hiring top-tier engineers.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: "Expert-led Interviews",
                description: "Gain access to a marketplace of vetted professionals from top tech companies",
              },
              {
                title: "Candidate Experience",
                description: "Deliver an excellent candidate experience with structured and expert led interviews",
              },
              {
                title: "Rapid Feedback Cycle",
                description: "Get detailed reports with actionable feedback within 120 minutes",
              },
              {
                title: "Transparent Process",
                description: "Post-interview feedback includes interviewer credentials, with interviews conducted on camera",
              },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex gap-6"
              >
                <div className="flex-shrink-0">
                  <CheckCircle2 className="w-6 h-6 text-primary mt-1" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section id="impact" className="py-20 md:py-32 bg-gradient-to-br from-primary/5 to-transparent">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center space-y-4 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Impact</h2>
            <p className="text-lg text-muted-foreground">Global leader in technical interviewing</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { metric: "2.5x", label: "faster hiring", company: "XpressBees" },
              { metric: "5%", label: "increase in applicant-to-hire ratio", company: "Yubi" },
              { metric: "80%", label: "reduction in interview scheduling time", company: "Tekion" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl border border-border bg-white text-center"
              >
                <div className="text-5xl font-bold text-primary mb-3">{stat.metric}</div>
                <p className="text-muted-foreground mb-2">{stat.label}</p>
                <p className="text-sm text-muted-foreground font-medium">{stat.company}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4 mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">Industry solutions</h2>
            <p className="text-lg text-muted-foreground max-w-2xl">Our solutions tailored for your industry</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Product Enterprises",
                description: "Hire top engineers company-wide in minutes",
              },
              {
                title: "IT Staffing",
                description: "Boost recruiter efficiency and productivity at scale",
              },
              {
                title: "Startups",
                description: "Scale your tech teams fast with minimal effort",
              },
              {
                title: "IT Services",
                description: "Simplify university hiring with scalable tech screening",
              },
              {
                title: "Universities/Colleges",
                description: "Simplify university hiring with scalable tech screening",
              },
            ].map((solution, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="p-8 rounded-xl border border-border bg-white hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <h3 className="text-lg font-semibold text-foreground mb-2 group-hover:text-primary transition">
                  {solution.title}
                </h3>
                <p className="text-muted-foreground">{solution.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-gradient-to-r from-primary/10 to-primary/5">
        <div className="container mx-auto px-4 text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground">
              Ready to streamline your interview process?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover how our interview-as-a-service can transform your recruitment strategy
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
              Request demo <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-foreground mb-4">Intervue</h3>
              <p className="text-sm text-muted-foreground">On a mission to change how the world interviews forever</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Products</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">AI Screen</a></li>
                <li><a href="#" className="hover:text-foreground transition">Interview as a Service</a></li>
                <li><a href="#" className="hover:text-foreground transition">Insights</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Solutions</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Product Enterprises</a></li>
                <li><a href="#" className="hover:text-foreground transition">IT Staffing</a></li>
                <li><a href="#" className="hover:text-foreground transition">Startups</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition">Blogs</a></li>
                <li><a href="#" className="hover:text-foreground transition">Case Studies</a></li>
                <li><a href="#" className="hover:text-foreground transition">Pricing</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">Intervue © 2026</p>
            <div className="flex gap-6 text-sm text-muted-foreground mt-4 md:mt-0">
              <a href="#" className="hover:text-foreground transition">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition">Terms</a>
              <a href="#" className="hover:text-foreground transition">Contact</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

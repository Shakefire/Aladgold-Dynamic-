"use client"

import { motion } from "framer-motion"
import { Briefcase, TrendingUp, Users, Gift, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  {
    icon: TrendingUp,
    title: "Growth & Development",
    description: "Continuous learning opportunities and career advancement",
  },
  {
    icon: Users,
    title: "Collaborative Environment",
    description: "Work with talented professionals on impactful projects",
  },
  {
    icon: Gift,
    title: "Competitive Benefits",
    description: "Attractive compensation and comprehensive benefits package",
  },
]

const openings = [
  {
    title: "Senior Full-Stack Developer",
    department: "Software Development",
    location: "Lagos, Nigeria",
    type: "Full-time",
  },
  { title: "IT Infrastructure Engineer", department: "IT Solutions", location: "Abuja, Nigeria", type: "Full-time" },
  { title: "Business Consultant", department: "Consultancy", location: "Lagos, Nigeria", type: "Full-time" },
]

export function CareersSection() {
  return (
    <section id="careers" className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4 font-medium">
            <Briefcase className="w-5 h-5" />
            Join Our Team
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Build Your Career with ALADGOLD DYNAMIC</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            At ALADGOLD DYNAMIC, we believe our people are our greatest asset. We're always looking for talented,
            passionate professionals who want to make a real impact. Join us in delivering exceptional solutions that
            transform organizations and communities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-8 shadow-lg border border-border text-center"
              >
                <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-3">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">Current Openings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {openings.map((job, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl p-6 shadow-lg border border-border hover:shadow-xl transition-all hover:-translate-y-1"
              >
                <h4 className="text-xl font-bold mb-3">{job.title}</h4>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Briefcase className="w-4 h-4 text-primary" />
                    <span>{job.department}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{job.type}</span>
                  </div>
                </div>
                <Button className="w-full">Apply Now</Button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-xl p-8 md:p-12 shadow-lg border border-border max-w-3xl mx-auto text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Don't See a Perfect Fit?</h3>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            We encourage spontaneous applications from qualified professionals who believe they can contribute to our
            mission. Send us your resume and tell us how you can add value to ALADGOLD DYNAMIC.
          </p>
          <Button size="lg" className="gap-2">
            Send Your Application
          </Button>
        </motion.div>
      </div>
    </section>
  )
}

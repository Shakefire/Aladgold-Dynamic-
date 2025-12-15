"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "ALADGOLD transformed our healthcare delivery system. Their expertise and commitment to excellence resulted in a solution that has significantly improved patient care across our facilities. The team was professional, responsive, and delivered beyond our expectations.",
    author: "Dr. Adebayo Ogunlesi",
    position: "Director of Health Services",
    organization: "Federal Ministry of Health",
  },
  {
    quote:
      "Working with ALADGOLD on our network infrastructure upgrade was a game-changer. Their technical expertise and project management skills ensured a smooth transition with minimal disruption to our operations. We now have a robust, secure network that supports our business growth.",
    author: "Mrs. Fatima Ibrahim",
    position: "Chief Information Officer",
    organization: "FirstBank Nigeria",
  },
  {
    quote:
      "The e-learning platform ALADGOLD developed has revolutionized education delivery at our institution. The solution is intuitive, scalable, and has enabled us to reach more students effectively. Their ongoing support has been exceptional.",
    author: "Prof. Chukwuemeka Nwosu",
    position: "Vice Chancellor",
    organization: "University of Lagos",
  },
  {
    quote:
      "ALADGOLD's consultancy services helped us modernize our operations and improve program effectiveness. Their strategic insights and practical recommendations have delivered measurable impact. A truly professional team that understands our sector.",
    author: "Mr. James Okoro",
    position: "Program Director",
    organization: "ActionAid Nigeria",
  },
]

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            Don't just take our word for it—hear from the organizations we've partnered with
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl p-8 shadow-lg border border-border relative"
            >
              <Quote className="w-12 h-12 text-primary/20 absolute top-6 right-6" />
              <div className="relative z-10">
                <p className="text-foreground/90 mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-bold text-lg">{testimonial.author}</p>
                  <p className="text-primary font-medium">{testimonial.position}</p>
                  <p className="text-muted-foreground">{testimonial.organization}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

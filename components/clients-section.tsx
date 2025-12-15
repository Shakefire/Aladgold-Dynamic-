"use client"

import { motion } from "framer-motion"
import { Building2 } from "lucide-react"

const clients = [
  { name: "Federal Ministry of Health", category: "Government" },
  { name: "FirstBank Nigeria", category: "Private Sector" },
  { name: "University of Lagos", category: "Education" },
  { name: "ActionAid Nigeria", category: "NGO" },
  { name: "Nigerian Communications Commission", category: "Government" },
  { name: "Shell Nigeria", category: "Private Sector" },
  { name: "World Bank", category: "Development Partner" },
  { name: "MTN Nigeria", category: "Private Sector" },
]

export function ClientsSection() {
  return (
    <section id="clients" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Trusted By Leading Organizations</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-balance">
            We've built long-term partnerships with government agencies, corporations, NGOs, and development partners
            across multiple sectors
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {clients.map((client, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="bg-card rounded-xl p-6 shadow-md border border-border hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col items-center text-center"
            >
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <Building2 className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-bold text-sm md:text-base mb-2 text-balance">{client.name}</h3>
              <span className="text-xs text-primary font-medium bg-primary/10 px-3 py-1 rounded-full">
                {client.category}
              </span>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-card rounded-xl p-8 md:p-12 shadow-lg border border-border max-w-4xl mx-auto text-center"
        >
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Long-Term Partnerships Built on Trust</h3>
          <p className="text-muted-foreground leading-relaxed">
            Our success is measured by the lasting relationships we build with our clients. We don't just deliver
            projects—we become trusted partners in our clients' growth and success, providing ongoing support and
            expertise that extends beyond individual engagements.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

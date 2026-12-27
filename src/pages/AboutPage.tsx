import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users, Target, Globe, Heart } from "lucide-react";

const values = [
  { icon: Users, title: "Creator-First", description: "Everything we build starts with the creator experience. We empower freelancers to showcase their talent and connect with the right clients." },
  { icon: Target, title: "Quality Over Quantity", description: "We focus on curating top-tier content creators rather than flooding the platform with noise." },
  { icon: Globe, title: "Accessible Globally", description: "Whether you're in Mumbai, Lagos, or São Paulo — Creator Adda connects talent across borders with localized support." },
  { icon: Heart, title: "Fair & Transparent", description: "No hidden fees, clear commission structures, and transparent dispute resolution. We believe trust is earned." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20 text-center"
        >
          <h1 className="text-4xl font-bold sm:text-5xl">
            About <span className="text-gradient">Creator Adda</span>
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-400">
            We're on a mission to become the go-to freelance marketplace for content creators worldwide.
            Whether you're a videographer, editor, thumbnail artist, or scriptwriter — Creator Adda is
            where your talent meets opportunity.
          </p>
        </motion.div>

        {/* Our Story */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="mb-6 text-center text-3xl font-bold">About the Project</h2>
          <div className="mx-auto max-w-3xl space-y-4 text-gray-400 leading-relaxed">
            <p>
              Creator Adda is a demo marketplace built for videographers, cinematographers, video
              editors, thumbnail designers, scriptwriters and voiceover artists. It explores how a
              platform made only for content creators could work.
            </p>
            <p>
              You can sign up, edit a profile, and post and browse jobs. The creator profiles, reviews
              and prices are sample data.
            </p>
          </div>
        </motion.div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="mb-10 text-center text-3xl font-bold">Our Values</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl border border-dark-border bg-dark-card/60 p-6"
              >
                <v.icon className="mb-3 text-neon-purple" size={28} />
                <h3 className="text-lg font-semibold text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-gray-400 leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 rounded-2xl border border-dark-border bg-dark-card/60 p-10 text-center"
        >
          <h2 className="text-2xl font-bold">Ready to Get Started?</h2>
          <p className="mt-3 text-gray-400">Explore the demo or create an account.</p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
            <Link to="/creators" className="rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan px-6 py-3 text-sm font-semibold text-white">
              Browse Creators
            </Link>
            <Link to="/blog" className="rounded-xl border border-dark-border px-6 py-3 text-sm font-medium text-white hover:border-neon-cyan/50">
              Read Our Blog
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

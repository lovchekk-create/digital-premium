import { motion } from 'framer-motion'

const footerLinks = {
  Product: ['About', 'Ecosystem', 'Technology', 'Roadmap'],
  Resources: ['Documentation', 'Whitepaper', 'Brand Kit', 'Blog'],
  Community: ['Twitter', 'Discord', 'Telegram', 'GitHub'],
}

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.querySelector(`#${id.toLowerCase()}`)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div>
            <motion.a
              href="#"
              className="text-2xl font-bold font-display tracking-wider text-gradient inline-block mb-4"
              whileHover={{ scale: 1.05 }}
              onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
            >
              DIGITAL
            </motion.a>
            <p className="text-lavender/40 text-sm leading-relaxed">
              A new dimension of digital innovation. Building the future, one block at a time.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      onClick={() => scrollTo(link)}
                      className="text-lavender/40 hover:text-lavender text-sm transition-colors duration-300"
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-lavender/30 text-sm">
            &copy; {new Date().getFullYear()} DIGITAL. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((item) => (
              <button
                key={item}
                className="text-lavender/30 hover:text-lavender/60 text-sm transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

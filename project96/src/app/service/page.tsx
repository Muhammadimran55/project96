const Services = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-blue-700 mb-6 text-center">Our Services</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { title: 'Web Development', desc: 'Full-stack websites using Next.js and modern stacks.' },
          { title: 'UI/UX Design', desc: 'Clean and responsive designs with Tailwind CSS.' },
          { title: 'Consulting', desc: 'Tech guidance and system architecture planning.' },
        ].map((service, index) => (
          <div key={index} className="p-6 bg-white rounded shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-blue-600 mb-2">{service.title}</h3>
            <p className="text-gray-700">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Services

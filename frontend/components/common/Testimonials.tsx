export default function Testimonials() {
  const testimonials = [
    {
      name: "Dr. Sarah Ahmed",
      role: "Radiologist",
      review:
        "AI Digital Doctor helps me review chest X-rays quickly while maintaining high confidence.",
    },
    {
      name: "Ali Hassan",
      role: "Patient",
      review:
        "The AI report was easy to understand and helped me know what to discuss with my doctor.",
    },
    {
      name: "Dr. John Smith",
      role: "Pulmonologist",
      review:
        "A promising platform that combines AI with practical healthcare workflows.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold">What People Say</h2>
          <p className="mt-4 text-gray-600">
            Feedback from doctors and patients.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((item) => (
            <div
              key={item.name}
              className="rounded-2xl border p-8 shadow hover:shadow-xl transition"
            >
              <p className="text-gray-600 italic">"{item.review}"</p>

              <h3 className="mt-6 text-xl font-bold">{item.name}</h3>

              <p className="text-blue-600">{item.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
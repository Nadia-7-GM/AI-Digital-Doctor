export default function FAQ() {
  const faqs = [
    {
      q: "Is AI Digital Doctor a replacement for doctors?",
      a: "No. It assists healthcare professionals and patients but does not replace clinical judgment.",
    },
    {
      q: "Which disease is supported?",
      a: "Currently, the platform focuses on pneumonia detection from chest X-rays.",
    },
    {
      q: "Is my medical data secure?",
      a: "Yes. User information is stored securely with authentication and access control.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-5xl px-6">

        <h2 className="mb-12 text-center text-4xl font-bold">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">

          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="rounded-xl border p-6"
            >
              <h3 className="text-xl font-semibold">
                {faq.q}
              </h3>

              <p className="mt-3 text-gray-600">
                {faq.a}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
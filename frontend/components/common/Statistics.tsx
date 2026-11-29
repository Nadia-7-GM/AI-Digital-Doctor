export default function Statistics() {
  const statistics = [
    {
      number: "98%",
      title: "AI Accuracy",
      description: "Reliable pneumonia prediction using AI.",
    },
    {
      number: "15K+",
      title: "X-rays Analyzed",
      description: "Medical images processed successfully.",
    },
    {
      number: "8K+",
      title: "Happy Patients",
      description: "Patients assisted through AI healthcare.",
    },
    {
      number: "24/7",
      title: "Medical Assistant",
      description: "Available anytime for support.",
    },
  ];

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            Trusted by Thousands
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            Empowering healthcare with Artificial Intelligence.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-gray-200 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <h3 className="text-5xl font-bold text-blue-600">
                {item.number}
              </h3>

              <h4 className="mt-4 text-xl font-semibold text-gray-900">
                {item.title}
              </h4>

              <p className="mt-3 text-gray-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
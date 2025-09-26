import Button from "../components/Button";
export default function Features() {
  const features = [
    {
      title: "Fast Scanning",
      description: "Scan your files quickly with optimized algorithms for efficiency.",
      icon: "⚡",
    },
    {
      title: "Duplicate Detection",
      description: "Detect duplicate images, PDFs, and other files accurately.",
      icon: "🔍",
    },
    {
      title: "Auto Cleanup",
      description: "Premium users can automatically remove duplicates in batches.",
      icon: "🧹",
    },
    {
      title: "Secure & Private",
      description: "All processing is local. Your data never leaves your device.",
      icon: "🔒",
    },
    {
      title: "Multi-Platform",
      description: "Works on Windows, Mac, and mobile devices seamlessly.",
      icon: "💻📱",
    },
    {
      title: "Priority Support",
      description: "Get help faster with premium support options.",
      icon: "⭐",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <h1 className="text-4xl text-primary font-bold mb-10 text-center">
        Features
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-neutral-900 rounded-xl p-6 flex flex-col items-center text-center hover:shadow-lg transition"
          >
            <div className="text-4xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-neutral-300">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

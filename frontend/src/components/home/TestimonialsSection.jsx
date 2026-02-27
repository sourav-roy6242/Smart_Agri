import { FaQuoteLeft } from "react-icons/fa";

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Ramesh Patel",
      feedback:
        "FarmSmart helped me detect crop diseases early and saved my harvest!",
    },
    {
      name: "Anita Sharma",
      feedback:
        "The learning hub is amazing. I improved my farming skills greatly.",
    },
    {
      name: "John Miller",
      feedback: "Buying farming tools has never been easier. Great platform!",
    },
  ];

  return (
    <section id="testimonials" className="py-32 bg-white text-center">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-gray-800 mb-16">
          What Farmers Say
        </h2>

        <div className="grid md:grid-cols-3 gap-10">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-green-50 p-10 rounded-3xl shadow-lg">
              <FaQuoteLeft className="text-3xl text-green-600 mb-4 mx-auto" />
              <p className="text-gray-600 mb-6">"{item.feedback}"</p>
              <h3 className="font-semibold text-lg">{item.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

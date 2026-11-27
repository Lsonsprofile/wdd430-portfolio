import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Emmanuel Ndogo for collaboration or job opportunities.",
};

export default function Contact() {
  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">Contact Me</h1>
      <p className="text-gray-600">
        You can reach me at my email address, or connect with me on LinkedIn.
      </p>
    </div>
  );
}
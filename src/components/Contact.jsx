import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.includes("@") || !formData.message.trim()) {
      setStatus({
        type: "error",
        text: "Please enter your name, a valid email address, and a message.",
      });
      return;
    }

    setStatus({
      type: "success",
      text: `Thank you, ${formData.name}! Your note has been recorded.`,
    });
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
      <div className="bg-[#f4ece0] dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-2xl p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-5">
          <h2 className="font-serif-editorial text-4xl sm:text-5xl font-semibold text-stone-900 dark:text-stone-100">
            let’s connect
          </h2>
          <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
            Have a project in mind, a collaboration idea, or just want to talk about UI/UX and frontend development? Send a note or reach out directly.
          </p>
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

          <ul className="space-y-3 text-sm text-stone-800 dark:text-stone-200 pt-2">
            <li>
              <span className="text-stone-500 dark:text-stone-400 block text-xs">Email</span>
              <a
                href="mailto:juliannebandolon.777@gmail.com"
                className="underline underline-offset-4 hover:text-rose-600"
              >
                juliannebandolon.777@gmail.com
              </a>
            </li>
            <li>
              <span className="text-stone-500 dark:text-stone-400 block text-xs">Phone</span>
              <a href="tel:09690248704" className="hover:underline">
                09690248704
              </a>
            </li>
            <li className="pt-2 flex flex-wrap gap-2">
              <a
                href="https://www.linkedin.com/in/julianne-bandolon-175379382"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full border border-stone-500/70 dark:border-stone-600 text-xs hover:bg-white dark:hover:bg-stone-800 transition"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://github.com/dre3amw3aver"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full border border-stone-500/70 dark:border-stone-600 text-xs hover:bg-white dark:hover:bg-stone-800 transition"
              >
                GitHub (@dre3amw3aver) ↗
              </a>
              <a
                href="https://www.facebook.com/share/1QH5pFN6ZB/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full border border-stone-500/70 dark:border-stone-600 text-xs hover:bg-white dark:hover:bg-stone-800 transition"
              >
                Facebook ↗
              </a>
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-stone-600 dark:text-stone-400 mb-1">
                Your Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Jane Doe"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-700"
              />
            </div>
            <div>
              <label className="block text-xs text-stone-600 dark:text-stone-400 mb-1">
                Email Address
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="jane@example.com"
                className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-stone-600 dark:text-stone-400 mb-1">
              Message
            </label>
            <textarea
              rows="4"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Write your note here..."
              className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-stone-700"
            />
          </div>

          {status.text && (
            <p
              className={`text-xs ${
                status.type === "error"
                  ? "text-rose-600 dark:text-rose-400"
                  : "text-emerald-700 dark:text-emerald-400"
              }`}
            >
              {status.text}
            </p>
          )}

          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-medium hover:opacity-90 transition cursor-pointer"
          >
            Send Note
          </button>
        </form>
      </div>
    </section>
  );
}
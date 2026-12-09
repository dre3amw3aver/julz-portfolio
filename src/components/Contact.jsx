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
import { useState } from "react";
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Send,
} from "lucide-react";
import emailjs from "@emailjs/browser";

import type { ReactNode } from "react";
import { useToast } from "../ui/use-toast";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Textarea } from "../ui/textarea";

/* ================= TYPES ================= */
type ContactInfoProps = {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
};

/* ================= EMAIL JS CONFIG ================= */
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const AUTO_REPLY_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
/* =================================================== */

export const Contact = () => {
  const { toast } = useToast();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  /* ================= HANDLERS ================= */

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email))
      return "Enter a valid email address";
    if (formData.message.trim().length < 10)
      return "Message must be at least 10 characters";
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const error = validateForm();
    if (error) {
      toast({
        title: "Validation Error",
        description: error,
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      // MAIN EMAIL
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          message: formData.message,
        },
        PUBLIC_KEY
      );

      // AUTO REPLY (optional)
      try {
        await emailjs.send(
          SERVICE_ID,
          AUTO_REPLY_TEMPLATE_ID,
          {
            to_email: formData.email,
            user_name: formData.name,
          },
          PUBLIC_KEY
        );
      } catch {
        // silently ignore auto-reply errors
      }

      toast({
        title: "Message Sent 🚀",
        description: "Thanks for reaching out! I’ll reply soon.",
      });

      setSent(true);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error("EmailJS Error:", err);
      toast({
        title: "Something went wrong",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ================= UI ================= */

  return (
    <section
      id="contact"
      className="section-padding bg-slate-200/30 dark:bg-background"
    >
      <div className="container mx-auto">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to start your next project? Let’s build something great.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* LEFT INFO */}
          <div className="space-y-8">
            <h3 className="text-2xl font-semibold">Let’s Connect</h3>

            <div className="space-y-5">
              <ContactInfo
                icon={<Phone size={20} className="text-cyan-400" />}
                label="Phone"
                value="+91 7498029550"
                href="tel:+917498029550"
              />
              <ContactInfo
                icon={<Mail size={20} className="text-orange-400" />}
                label="Email"
                value="thechandole@gmail.com"
                href="mailto:thechandole@gmail.com"
              />
              <ContactInfo
                icon={<Github size={20} className="text-cyan-400" />}
                label="GitHub"
                value="github.com/thechandole"
                href="https://github.com/thechandole"
              />
              <ContactInfo
                icon={<Linkedin size={20} className="text-orange-400" />}
                label="LinkedIn"
                value="linkedin.com/in/akash-chandole"
                href="https://linkedin.com/in/akash-chandole-57830223b"
              />
            </div>

            <div className="card-portfolio flex items-start gap-3 p-4 rounded-xl bg-linear-to-r from-cyan-400/10 to-orange-400/10 border border-accent/20">
              <div className="p-2 rounded-full bg-cyan-400/20 mt-1">
                <MapPin className="text-cyan-400" size={20} />
              </div>
              <p className="text-muted-foreground mt-1">
                Based in India, available for remote work and collaboration worldwide.
              </p>
            </div>
          </div>

          {/* FORM */}
          <div className="card-portfolio">
            <h3 className="text-2xl font-semibold mb-6">
              Send a Message
            </h3>

            {sent ? (
              <div className="text-center py-12">
                <p className="text-green-500 text-lg font-semibold">
                  ✅ Message sent successfully!
                </p>
                <p className="text-muted-foreground mt-2">
                  I’ll get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Input
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                  />
                  <Input
                    name="email"
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                  />
                </div>

                <Input
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  required
                />

                <Textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={handleInputChange}
                />

                <p className="text-xs text-right text-muted-foreground">
                  {formData.message.length}/500
                </p>

                <Button
                  type="submit"
                  className="w-full btn-hero"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={18} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

/* ================= CONTACT INFO COMPONENT ================= */
const ContactInfo = ({
  icon,
  label,
  value,
  href,
}: ContactInfoProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="
      flex items-center gap-4 p-4 rounded-xl
      bg-card hover:bg-muted/60
      border border-border
      transition
    "
  >
    <div className="p-3 bg-muted rounded-full flex items-center justify-center">
      {icon}
    </div>
    <div>
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-semibold hover:text-cyan-400">
        {value}
      </p>
    </div>
  </a>
);

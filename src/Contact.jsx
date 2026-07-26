import { Mail, Phone, MapPin, Send } from "lucide-react";
import emailjs from "@emailjs/browser";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact({ darkMode }) {
  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm("service_80x49fk", "template_iddh7xu", e.target, {
        publicKey: "a7FjKd6ogGMKow9b_",
      })
      .then(() => {
        alert("Message Sent Successfully");
        e.target.reset();
      })
      .catch(() => {
        alert("Error Sending Message");
      });
  };

  return (
    <section
      id="contact"
      className={`py-28 transition-all duration-500 ${
        darkMode ? "bg-black text-white" : "bg-white text-gray-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <p className="uppercase tracking-[5px] text-cyan-500 font-semibold">
            Contact Me
          </p>

          <h2 className="text-5xl font-bold mt-3">
            Let's Work
            <span className="text-cyan-500"> Together</span>
          </h2>

          <p
            className={`mt-6 max-w-2xl mx-auto leading-8 ${
              darkMode ? "text-gray-400" : "text-gray-600"
            }`}
          >
            Have a project in mind? Feel free to contact me. I'll be happy to
            discuss your ideas.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-14">
          {/* Left */}
          <div>
            <div
              className={`rounded-3xl p-8 ${
                darkMode
                  ? "bg-slate-900 border border-slate-800"
                  : "bg-gray-100 border border-gray-200"
              }`}
            >
              <h3 className="text-3xl font-bold mb-8">Contact Information</h3>

              <div className="space-y-7">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                    <Mail size={22} />
                  </div>

                  <div>
                    <p className="font-semibold">Email</p>

                    <a
                      href="mailto:m20242028@gmail.com"
                      className="text-gray-500 hover:text-cyan-500"
                    >
                      m20242028@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                    <Phone size={22} />
                  </div>

                  <a
                    href="tel:+201030671991"
                    className="text-gray-500 hover:text-cyan-500"
                  >
                    +201030671991
                  </a>
                </div>

                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-cyan-500 flex items-center justify-center text-white">
                    <MapPin size={22} />
                  </div>

                  <div>
                    <p className="font-semibold">Location</p>

                    <p className="text-gray-500">Egypt</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-10">
                <a
                  href="https://github.com/Mohamed-Mohaned"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-cyan-500 hover:bg-cyan-600 flex items-center justify-center text-white"
                >
                  <FaGithub size={22} />
                </a>

                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white"
                >
                  <FaLinkedin size={22} />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}

          <div
            className={`rounded-3xl p-8 ${
              darkMode
                ? "bg-slate-900 border border-slate-800"
                : "bg-gray-100 border border-gray-200"
            }`}
          >
            <form onSubmit={sendEmail} className="space-y-6">
              <input
                type="text"
                placeholder="Your Name"
                className="
    w-full 
    px-5 py-3 
    rounded-xl 
    bg-white/10 
    border border-white/20 
    text-white 
    placeholder-gray-300
    outline-none
    focus:border-orange-500
    focus:ring-2
    focus:ring-orange-500/30
    transition
  "
              />

              <input
                type="email"
                placeholder="Your Email"
                className="
    w-full 
    px-5 py-3 
    rounded-xl 
    bg-white/10 
    border border-white/20 
    text-white 
    placeholder-gray-300
    outline-none
    focus:border-orange-500
    focus:ring-2
    focus:ring-orange-500/30
  "
              />

              <input
                type="text"
                name="subject"
                placeholder="Subject"
                className="
    w-full 
    px-5 py-3 
    rounded-xl 
    bg-white/10 
    border border-white/20 
    text-white 
    placeholder-gray-300
    outline-none
    focus:border-orange-500
    focus:ring-2
    focus:ring-orange-500/30
    transition
  "
              />

              <textarea
                placeholder="Your Message"
                className="
    w-full 
    px-5 py-3 
    rounded-xl 
    bg-white/10 
    border border-white/20 
    text-white 
    placeholder-gray-300
    outline-none
    focus:border-orange-500
    focus:ring-2
    focus:ring-orange-500/30
  "
              ></textarea>

              <button
                type="submit"
                className="w-full h-14 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold flex items-center justify-center gap-2 hover:scale-[1.02] transition cursor-pointer"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

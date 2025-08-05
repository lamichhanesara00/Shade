import React, { useState, useEffect } from "react";
import {
  User,
  MapPin,
  Briefcase,
  Upload,
  Send,
  Star,
  Users,
  Trophy,
  Heart,
} from "lucide-react";

export default function CareerForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    address: "",
    position: "",
    cv: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileName, setFileName] = useState("");
  const [isVisible, setIsVisible] = useState(false);

  const positions = [
    "Frontend Developer",
    "Backend Developer",
    "UI/UX Designer",
    "Digital Marketer",
    "Project Manager",
  ];

  const benefits = [
    {
      icon: Users,
      title: "Great Team",
      description: "Work alongside talented professionals who inspire each other",
      color: "blue",
    },
    {
      icon: Trophy,
      title: "Growth",
      description: "Continuous learning opportunities and career advancement",
      color: "green",
    },
    {
      icon: Star,
      title: "Innovation",
      description: "Work on cutting-edge projects that shape the future",
      color: "purple",
    },
    {
      icon: Heart,
      title: "Culture",
      description: "Inclusive environment where everyone's voice matters",
      color: "red",
    },
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "cv" && files && files[0]) {
      setFileName(files[0].name);
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.firstName ||
      !formData.lastName ||
      !formData.address ||
      !formData.position ||
      !formData.cv
    ) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      console.log("Form Data:", formData);
      alert("🎉 Application submitted successfully! We'll be in touch soon.");
      setIsSubmitting(false);

      setFormData({
        firstName: "",
        lastName: "",
        address: "",
        position: "",
        cv: null,
      });
      setFileName("");

      const fileInput = document.querySelector('input[type="file"]');
      if (fileInput) fileInput.value = "";
    }, 2000);
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-100 via-gray-200 to-gray-300 text-black">
      <div className="container mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Left Side - Encouraging Text */}
          <div
            className={`space-y-8 lg:pr-8 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-black">
              <span className="bg-gradient-to-r from-black to-gray-700 bg-clip-text text-transparent">
                Join Our
              </span>
              <span className="block text-gray-800">Amazing Team</span>
            </h1>

            <p className="text-lg text-gray-700">
              We're looking for passionate individuals who want to make a
              difference. Be part of a company that values innovation,
              creativity, and personal growth.
            </p>

            {/* Benefits Grid */}
            <div className="grid grid-cols-2 gap-6">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div
                    key={index}
                    className="bg-white/70 shadow border border-gray-300 rounded-xl p-4 transition duration-300 hover:scale-[1.02]"
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <Icon className={`h-5 w-5 text-${benefit.color}-600`} />
                      <h3 className="font-semibold text-sm text-gray-900">
                        {benefit.title}
                      </h3>
                    </div>
                    <p className="text-sm text-gray-600">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="bg-white border border-gray-300 p-4 rounded-lg shadow mt-4">
              <p className="font-medium text-gray-800 mb-1">
                Ready to start your journey?
              </p>
              <p className="text-sm text-gray-600">
                Fill out the form and let's build something amazing together!
              </p>
            </div>
          </div>

          {/* Right Side - Career Form */}
          <div
            className={`bg-white/80 rounded-2xl p-8 border border-gray-300 shadow-xl transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-10"
            }`}
          >
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-gray-800">
                Career Application
              </h2>
              <p className="text-gray-600 text-sm">
                Start your journey with us today
              </p>
            </div>

            <div className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                    <User className="w-4 h-4" /> First Name
                  </label>
                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    placeholder="John"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 placeholder-gray-400"
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                    <User className="w-4 h-4" /> Last Name
                  </label>
                  <input
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    placeholder="Doe"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 placeholder-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                  <MapPin className="w-4 h-4" /> Address
                </label>
                <input
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="123 Main Street"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800 placeholder-gray-400"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                  <Briefcase className="w-4 h-4" /> Position
                </label>
                <select
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-800"
                >
                  <option value="">-- Select a position --</option>
                  {positions.map((pos, i) => (
                    <option key={i} value={pos}>
                      {pos}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700 flex items-center gap-1">
                  <Upload className="w-4 h-4" /> Upload CV
                </label>
                <input
                  type="file"
                  name="cv"
                  onChange={handleChange}
                  accept=".pdf,.doc,.docx"
                  className="w-full px-4 py-2 border border-gray-300 rounded-md bg-white text-gray-700 file:bg-gray-800 file:text-white file:rounded-md file:px-3 file:py-1 file:cursor-pointer hover:file:bg-gray-900"
                />
                {fileName && (
                  <p className="text-sm text-green-600 mt-1">
                    ✓ Selected: {fileName}
                  </p>
                )}
              </div>

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full py-3 bg-black text-white rounded-md hover:bg-gray-900 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="animate-pulse">Submitting...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Submit Application
                  </>
                )}
              </button>
            </div>

            <p className="text-sm text-gray-500 mt-6 border-t pt-4">
              We’ll review your application and get back to you within 48 hours.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

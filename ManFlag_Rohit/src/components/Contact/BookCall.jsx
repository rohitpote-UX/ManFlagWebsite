import React, { useState } from "react";
import { ArrowUpRight, Phone, Dumbbell, Flame } from "lucide-react";
import { submitBooking } from "../../api/api";

const goals = [
  "Weight Loss",
  "Muscle Gain",
  "Body Transformation",
  "Strength Training",
];

const highlights = [
  {
    num: "01",
    title: "20-Minute Strategy Session",
    desc: "Direct 1-on-1 assessment of your current physique & schedule.",
    Icon: Phone,
  },
  {
    num: "02",
    title: "Personalized Fitness Roadmap",
    desc: "Structured training split & nutrition targets built for you.",
    Icon: Dumbbell,
  },
  {
    num: "03",
    title: "Body Transformation Guidance",
    desc: "Clear milestones for fat loss, muscle gain, and strength.",
    Icon: Flame,
  },
];

const BookCall = () => {
  const [selectedGoal, setSelectedGoal] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    preferred_date: "",
    preferred_time: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [feedback, setFeedback] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: null }));
  };

  const handleGoalSelect = (goal) => {
    setSelectedGoal(goal);
    if (errors.goal) setErrors((prev) => ({ ...prev, goal: null }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    setErrors({});
    setFeedback("");

    if (!selectedGoal) {
      setErrors({ goal: ["Please select a fitness goal."] });
      setStatus("error");
      setFeedback("Please fix the errors below.");
      return;
    }

    const payload = {
      ...form,
      goal: selectedGoal,
    };

    try {
      const res = await submitBooking(payload);
      setStatus("success");
      setFeedback(res.data.message);
      setForm({ name: "", email: "", preferred_date: "", preferred_time: "" });
      setSelectedGoal(null);
    } catch (err) {
      setStatus("error");
      if (err.errors) {
        setErrors(err.errors);
        setFeedback("Please fix the errors below.");
      } else {
        setFeedback(err.message || "Something went wrong. Please try again.");
      }
    }
  };

  return (
    <section
      id="book-call"
      className="w-full px-6 md:px-12 lg:px-16 py-24 lg:py-32 bg-white text-black"
    >
      <div className="max-w-[1440px] mx-auto">
        {/* EDITORIAL SECTION HEADER BAR */}
        <div className="flex items-center justify-between text-[11px] tracking-[0.28em] uppercase text-black/50 pb-6 mb-12 lg:mb-16 border-b border-black/10">
          <span className="flex items-center gap-3">
            <span className="text-red-600 font-semibold">[ 04 ]</span>
            <span>CONSULTATION</span>
          </span>
          <span className="hidden sm:inline font-mono">
            KUSUR / KARAD · MON – SAT
          </span>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT 5 COLS: EDITORIAL PITCH */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-10">
            <div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.04] tracking-tight font-[t2]">
                Book Your{" "}
                <span className="text-red-600 block sm:inline">
                  Fitness Call
                </span>
              </h2>

              <p className="mt-6 text-base text-black/65 max-w-md leading-relaxed">
                Schedule a quick consultation call to discuss your fitness
                goals, training plan, and transformation strategy.
              </p>
            </div>

            <div className="flex flex-col divide-y divide-black/10 border-y border-black/10">
              {highlights.map(({ num, title, desc, Icon }) => (
                <div
                  key={num}
                  className="py-5 flex items-start gap-4 group"
                >
                  <div className="w-10 h-10 rounded-full bg-red-50 text-red-600 group-hover:bg-red-600 group-hover:text-white flex items-center justify-center shrink-0 transition-colors duration-300">
                    <Icon size={17} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-red-600 font-semibold">
                        [{num}]
                      </span>
                      <h3 className="text-sm font-bold tracking-wide text-black">
                        {title}
                      </h3>
                    </div>
                    <p className="text-xs text-black/55 mt-1 leading-relaxed">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT 7 COLS: ELEVATED FORM CARD */}
          <div className="lg:col-span-7 bg-[#fafafa] border border-black/10 rounded-3xl p-7 sm:p-10 lg:p-12 shadow-[0_24px_70px_rgba(0,0,0,0.06)]">
            <form className="flex flex-col gap-8" onSubmit={handleSubmit}>
              {/* NAME & EMAIL ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-[0.26em] text-black/50 block mb-2">
                    01 / Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-transparent border-b border-black/25 py-3 text-sm font-medium outline-none focus:border-red-600 transition-colors"
                  />
                  {errors.name && (
                    <span className="text-xs text-red-600 mt-1.5 block">
                      {errors.name[0]}
                    </span>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase tracking-[0.26em] text-black/50 block mb-2">
                    02 / Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="john@email.com"
                    className="w-full bg-transparent border-b border-black/25 py-3 text-sm font-medium outline-none focus:border-red-600 transition-colors"
                  />
                  {errors.email && (
                    <span className="text-xs text-red-600 mt-1.5 block">
                      {errors.email[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* GOAL SELECT */}
              <div>
                <label className="text-[10px] font-mono uppercase tracking-[0.26em] text-black/50 mb-4 block">
                  03 / Select Your Goal
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {goals.map((goal, index) => {
                    const active = selectedGoal === goal;
                    return (
                      <button
                        key={index}
                        type="button"
                        onClick={() => handleGoalSelect(goal)}
                        className={`flex items-center justify-between border rounded-xl px-4 py-3 text-xs font-semibold tracking-wider uppercase transition-all duration-300 cursor-pointer ${
                          active
                            ? "bg-red-600 text-white border-red-600 shadow-[0_10px_25px_rgba(220,38,38,0.25)]"
                            : "bg-white text-black/80 border-black/15 hover:border-red-600 hover:text-red-600"
                        }`}
                      >
                        <span>{goal}</span>
                        <span
                          className={`w-2 h-2 rounded-full ${
                            active ? "bg-white" : "bg-black/15"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
                {errors.goal && (
                  <span className="text-xs text-red-600 mt-2 block">
                    {errors.goal[0]}
                  </span>
                )}
              </div>

              {/* DATE & TIME ROW */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label className="text-[10px] font-mono uppercase tracking-[0.26em] text-black/50 block mb-2">
                    04 / Preferred Date
                  </label>
                  <input
                    type="date"
                    name="preferred_date"
                    value={form.preferred_date}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-black/25 py-3 text-sm font-medium outline-none focus:border-red-600 transition-colors"
                  />
                  {errors.preferred_date && (
                    <span className="text-xs text-red-600 mt-1.5 block">
                      {errors.preferred_date[0]}
                    </span>
                  )}
                </div>

                <div>
                  <label className="text-[10px] font-mono uppercase tracking-[0.26em] text-black/50 block mb-2">
                    05 / Preferred Time
                  </label>
                  <input
                    type="time"
                    name="preferred_time"
                    value={form.preferred_time}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-black/25 py-3 text-sm font-medium outline-none focus:border-red-600 transition-colors"
                  />
                  {errors.preferred_time && (
                    <span className="text-xs text-red-600 mt-1.5 block">
                      {errors.preferred_time[0]}
                    </span>
                  )}
                </div>
              </div>

              {/* Feedback Banner */}
              {feedback && (
                <p
                  className={`text-sm font-medium px-4 py-3 rounded-xl ${
                    status === "success"
                      ? "bg-green-50 text-green-700 border border-green-200"
                      : "bg-red-50 text-red-600 border border-red-200"
                  }`}
                >
                  {feedback}
                </p>
              )}

              {/* CTA */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-black/45">
                  NO COMMITMENT REQUIRED
                </span>
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex items-center justify-center gap-3 bg-black text-white hover:bg-red-600 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-[0.22em] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed group cursor-pointer"
                >
                  <span>
                    {status === "loading" ? "BOOKING..." : "BOOK MY CALL"}
                  </span>
                  <ArrowUpRight
                    size={16}
                    className="group-hover:rotate-45 transition-transform duration-300"
                  />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookCall;

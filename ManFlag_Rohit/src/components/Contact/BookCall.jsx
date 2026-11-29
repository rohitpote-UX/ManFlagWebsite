import React, { useState } from "react";
import { Phone, Dumbbell, Flame } from "lucide-react";
import { submitBooking } from "../../api/api";

const goals = [
    "Weight Loss",
    "Muscle Gain",
    "Body Transformation",
    "Strength Training",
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
    const [status, setStatus] = useState(null); // null | "loading" | "success" | "error"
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

        // Client-side goal validation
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
        <section id="book-call" className="w-full px-6 md:px-12 lg:px-16 py-24 lg:py-32 bg-white text-black">
            
            <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-14 lg:gap-24 items-start">

                {/* LEFT SIDE */}
                <div className="font-[t1]">
                    <p className="text-xs uppercase tracking-[0.28em] text-red-600 font-semibold mb-4">
                        • CONSULTATION
                    </p>
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight">
                        Book Your <span className="text-red-600">Fitness Call</span>
                    </h2>

                    <p className="mt-6 text-base text-black/65 max-w-[440px] leading-relaxed">
                        Schedule a quick consultation call to discuss your fitness goals,
                        training plan and transformation strategy.
                    </p>

                    <div className="mt-12 space-y-5 text-sm text-black/80 font-medium">
                        <div className="flex items-center gap-3.5">
                            <span className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                                <Phone size={16} />
                            </span>
                            <span>20 minute strategy session</span>
                        </div>
                        <div className="flex items-center gap-3.5">
                            <span className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                                <Dumbbell size={16} />
                            </span>
                            <span>Personalized fitness roadmap</span>
                        </div>
                        <div className="flex items-center gap-3.5">
                            <span className="w-9 h-9 rounded-full bg-red-50 text-red-600 flex items-center justify-center">
                                <Flame size={16} />
                            </span>
                            <span>Body transformation guidance</span>
                        </div>
                    </div>
                </div>

                {/* FORM */}
                <form className="flex flex-col gap-10 font-[t1]" onSubmit={handleSubmit}>

                    {/* NAME */}
                    <div>
                        <label className="text-xs uppercase tracking-[0.3em] text-black/40">
                            Your Name
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="John Doe"
                            className="w-full border-b border-black/30 py-3 outline-none focus:border-red-600 transition-all"
                        />
                        {errors.name && <span className="text-xs text-red-500 mt-1 block">{errors.name[0]}</span>}
                    </div>

                    {/* EMAIL */}
                    <div>
                        <label className="text-xs uppercase tracking-[0.3em] text-black/40">
                            Email
                        </label>

                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="john@email.com"
                            className="w-full border-b border-black/30 py-3 outline-none focus:border-red-600 transition-all"
                        />
                        {errors.email && <span className="text-xs text-red-500 mt-1 block">{errors.email[0]}</span>}
                    </div>

                    {/* GOAL SELECT */}
                    <div>
                        <label className="text-xs uppercase tracking-[0.3em] text-black/40 mb-4 block">
                            Select Your Goal
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                            {goals.map((goal, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => handleGoalSelect(goal)}
                                    className={`border rounded-full px-4 py-2 text-sm transition-all text-red-600
                  ${selectedGoal === goal
                                            ? "bg-red-600 text-white border-red-600"
                                            : "border-black/30 hover:border-red-600"
                                        }`}
                                >
                                    {goal}
                                </button>
                            ))}
                        </div>
                        {errors.goal && <span className="text-xs text-red-500 mt-2 block">{errors.goal[0]}</span>}
                    </div>

                    {/* DATE */}
                    <div>
                        <label className="text-xs uppercase tracking-[0.3em] text-black/40">
                            Preferred Date
                        </label>

                        <input
                            type="date"
                            name="preferred_date"
                            value={form.preferred_date}
                            onChange={handleChange}
                            className="w-full border-b border-black/30 py-3 outline-none focus:border-red-600 transition-all"
                        />
                        {errors.preferred_date && <span className="text-xs text-red-500 mt-1 block">{errors.preferred_date[0]}</span>}
                    </div>

                    {/* TIME */}
                    <div>
                        <label className="text-xs uppercase tracking-[0.3em] text-black/40">
                            Preferred Time
                        </label>

                        <input
                            type="time"
                            name="preferred_time"
                            value={form.preferred_time}
                            onChange={handleChange}
                            className="w-full border-b border-black/30 py-3 outline-none focus:border-red-600 transition-all"
                        />
                        {errors.preferred_time && <span className="text-xs text-red-500 mt-1 block">{errors.preferred_time[0]}</span>}
                    </div>

                    {/* Feedback Banner */}
                    {feedback && (
                        <p className={`text-sm font-medium ${status === "success" ? "text-green-600" : "text-red-500"}`}>
                            {status === "success" ? "✅ " : "⚠️ "}{feedback}
                        </p>
                    )}

                    {/* CTA */}
                    <button
                        type="submit"
                        disabled={status === "loading"}
                        className="mt-6 w-fit bg-red-600 text-white px-8 py-4 rounded-full text-sm tracking-wider hover:scale-105 hover:bg-black transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {status === "loading" ? "Booking..." : "Book My Call"}
                    </button>

                </form>
            </div>
        </section>
    );
};

export default BookCall;
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Search, Clock, Video, Check } from "lucide-react";

// ─── Types ───────────────────────────────────────────────
interface Mentor {
    id: string;
    name: string;
    primarySkills: string[];
    secondarySkills: string[];
    experience: number;
    languages: string[];
    availability: boolean;
    meetLink: string;
    rating: number;
    sessionsCompleted: number;
    avatar: string;
}

enum Step {
    SelectSkills = 1,
    SelectTime = 2,
    ConfirmMatch = 3,
}

// ─── Constants ───────────────────────────────────────────
const AI_SKILLS = [
    "Build AI tools with ChatGPT",
    "Make AI generate perfect prompts",
    "Automate boring work with AI",
    "Create viral videos using AI",
    "Earn money freelancing with AI",
    "Generate stunning AI images",
    "Run your own local AI models",
    "Create realistic AI artwork",
    "Write marketing content with AI",
    "Build your own AI assistants",
];

const MOCK_MENTORS: Mentor[] = [
    {
        id: "m1",
        name: "Alex Rivera",
        primarySkills: ["ChatGPT", "Prompt Engineering"],
        secondarySkills: ["AI Automation"],
        experience: 5,
        languages: ["English", "Spanish"],
        availability: true,
        meetLink: "https://meet.google.com/abc-defg-hij",
        rating: 4.9,
        sessionsCompleted: 1240,
        avatar: "https://picsum.photos/seed/alex/200",
    },
    {
        id: "m2",
        name: "Sarah Chen",
        primarySkills: ["AI Video Editing", "Midjourney"],
        secondarySkills: ["Stable Diffusion"],
        experience: 4,
        languages: ["English", "Mandarin"],
        availability: true,
        meetLink: "https://meet.google.com/xyz-uvwx-yz1",
        rating: 5.0,
        sessionsCompleted: 850,
        avatar: "https://picsum.photos/seed/sarah/200",
    },
    {
        id: "m3",
        name: "Marcus Thorne",
        primarySkills: ["AI Automation", "Freelancing with AI"],
        secondarySkills: ["ChatGPT"],
        experience: 6,
        languages: ["English"],
        availability: true,
        meetLink: "https://meet.google.com/pqr-stuv-wxy",
        rating: 4.8,
        sessionsCompleted: 2100,
        avatar: "https://picsum.photos/seed/marcus/200",
    },
];

const PRICING: Record<string, number> = {
    "30": 19,
    "60": 29,
    "120": 49,
};

const LANGUAGES = ["English", "Telugu", "Hindi"];

const findBestMentor = (userSkills: string[]): Promise<Mentor> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const matched = MOCK_MENTORS.find(
                (m) =>
                    m.primarySkills.some((skill) => userSkills.includes(skill)) ||
                    m.secondarySkills.some((skill) => userSkills.includes(skill))
            );
            resolve(matched || MOCK_MENTORS[0]);
        }, 1800);
    });
};

const calculatePrice = (mins: number): number => {
    if (PRICING[String(mins)]) return PRICING[String(mins)];
    return Math.round(mins * 0.5);
};

// ─── Main Page ───────────────────────────────────────────
export default function HireMentorPage() {
    const [currentStep, setCurrentStep] = useState<Step>(Step.SelectSkills);
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const [selectedLanguage, setSelectedLanguage] = useState("English");
    const [duration, setDuration] = useState(60);
    const [isMatching, setIsMatching] = useState(false);
    const [matchedMentor, setMatchedMentor] = useState<Mentor | null>(null);
    const [customSkill, setCustomSkill] = useState("");

    const toggleSkill = (skill: string) => {
        setSelectedSkills((prev) =>
            prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
        );
    };

    const handleCustomSkillAdd = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && customSkill.trim()) {
            if (!selectedSkills.includes(customSkill.trim())) {
                setSelectedSkills((prev) => [...prev, customSkill.trim()]);
            }
            setCustomSkill("");
        }
    };

    const startMatching = async () => {
        setIsMatching(true);
        setCurrentStep(Step.ConfirmMatch);
        const mentor = await findBestMentor(selectedSkills);
        setMatchedMentor(mentor);
        setIsMatching(false);
    };

    const stepInfo = [
        { num: 1, label: "CHOOSE SKILL", icon: <Search className="w-4 h-4" /> },
        { num: 2, label: "PICK TIME", icon: <Clock className="w-4 h-4" /> },
        { num: 3, label: "LEARN LIVE", icon: <Video className="w-4 h-4" /> },
    ];

    return (
        <div className="min-h-screen" style={{ backgroundColor: "#FFD700" }}>
            {/* ── Page Header ── */}
            <div className="px-4 md:px-6 pt-10 pb-6 max-w-4xl mx-auto">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border-4 border-black shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all rounded-xl font-black text-sm mb-8"
                >
                    <ArrowLeft className="w-4 h-4" />
                    BACK TO HOME
                </Link>

                <h1 className="text-3xl md:text-5xl font-black text-black mb-3 leading-tight">
                    HIRE A{" "}
                    <span
                        className="px-3 py-1 border-4 border-black shadow-[6px_6px_0_0_#000] inline-block rounded-lg"
                        style={{ backgroundColor: "#4285F4", color: "white" }}
                    >
                        MENTOR
                    </span>
                </h1>
                <p className="text-lg font-bold text-black">
                    Learn any AI tool live — step by step, in your language.
                </p>
            </div>

            {/* ── Step Indicators ── */}
            <div className="px-4 md:px-6 max-w-4xl mx-auto mb-8">
                <div className="grid grid-cols-3 gap-3">
                    {stepInfo.map(({ num, label, icon }) => (
                        <div
                            key={num}
                            className={`p-3 md:p-4 border-4 border-black rounded-xl transition-all ${currentStep >= num
                                    ? "bg-white shadow-[4px_4px_0_0_#000]"
                                    : "bg-black/10 opacity-50"
                                }`}
                        >
                            <div className="flex flex-col sm:flex-row items-center sm:gap-3 gap-1">
                                <div
                                    className={`w-8 h-8 rounded-full border-3 border-black flex items-center justify-center font-black text-sm flex-shrink-0 ${currentStep > num
                                            ? "bg-black text-yellow-400"
                                            : currentStep === num
                                                ? "bg-black text-white"
                                                : "bg-white text-black"
                                        }`}
                                >
                                    {currentStep > num ? <Check className="w-4 h-4" /> : num}
                                </div>
                                <div>
                                    <div className="font-black text-xs md:text-sm text-black text-center sm:text-left">
                                        {label}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Step Content ── */}
            <div className="px-4 md:px-6 pb-16 max-w-4xl mx-auto">

                {/* ────── STEP 1: Select Skills ────── */}
                {currentStep === Step.SelectSkills && (
                    <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] rounded-2xl p-6 md:p-10">
                        <h2 className="text-2xl md:text-3xl font-black text-black mb-2">
                            What do you want to learn?
                        </h2>
                        <p className="text-sm font-bold text-gray-600 mb-6">
                            Select from the list or type your own.
                        </p>

                        {/* Skill Pills */}
                        <div className="flex flex-wrap gap-2 mb-6">
                            {AI_SKILLS.map((skill) => (
                                <button
                                    key={skill}
                                    onClick={() => toggleSkill(skill)}
                                    className={`px-4 py-2 rounded-full border-3 border-black font-black text-sm transition-all cursor-pointer hover:-translate-y-0.5 ${selectedSkills.includes(skill)
                                            ? "text-white shadow-[3px_3px_0_0_#000]"
                                            : "bg-white hover:bg-gray-50 shadow-[2px_2px_0_0_#000]"
                                        }`}
                                    style={
                                        selectedSkills.includes(skill)
                                            ? { backgroundColor: "#4285F4" }
                                            : {}
                                    }
                                >
                                    {selectedSkills.includes(skill) && (
                                        <span className="mr-1">✓</span>
                                    )}
                                    {skill}
                                </button>
                            ))}
                        </div>

                        {/* Custom skill input */}
                        <div className="mb-6">
                            <div className="relative border-4 border-black shadow-[4px_4px_0_0_#000] rounded-xl overflow-hidden">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Type a custom AI skill and press Enter..."
                                    value={customSkill}
                                    onChange={(e) => setCustomSkill(e.target.value)}
                                    onKeyDown={handleCustomSkillAdd}
                                    className="w-full pl-12 pr-4 py-3 text-sm font-bold bg-gray-50 focus:outline-none focus:bg-white transition-colors"
                                />
                            </div>
                            {/* Selected custom skills */}
                            {selectedSkills.filter((s) => !AI_SKILLS.includes(s)).length > 0 && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                    {selectedSkills
                                        .filter((s) => !AI_SKILLS.includes(s))
                                        .map((skill) => (
                                            <span
                                                key={skill}
                                                className="px-3 py-1 text-white text-xs font-black border-2 border-black rounded-full shadow-[2px_2px_0_0_#000]"
                                                style={{ backgroundColor: "#FF8C00" }}
                                            >
                                                + {skill}
                                            </span>
                                        ))}
                                </div>
                            )}
                        </div>

                        {/* Language Selection */}
                        <div className="mb-8">
                            <h3 className="text-xl font-black text-black mb-3">
                                Preferred Language
                            </h3>
                            <div className="flex flex-wrap gap-3">
                                {LANGUAGES.map((lang) => (
                                    <button
                                        key={lang}
                                        onClick={() => setSelectedLanguage(lang)}
                                        className={`px-6 py-3 rounded-full border-4 border-black font-black text-sm transition-all cursor-pointer ${selectedLanguage === lang
                                                ? "text-white shadow-[4px_4px_0_0_#000]"
                                                : "bg-white hover:bg-gray-50 shadow-[2px_2px_0_0_#000]"
                                            }`}
                                        style={
                                            selectedLanguage === lang
                                                ? { backgroundColor: "#000", color: "#FFD700" }
                                                : {}
                                        }
                                    >
                                        {lang}
                                    </button>
                                ))}
                            </div>
                            <p className="mt-2 text-xs font-bold text-gray-500 italic">
                                * Our mentors speak English, Telugu & Hindi fluently.
                            </p>
                        </div>

                        {/* CTA */}
                        <button
                            disabled={selectedSkills.length === 0}
                            onClick={() => setCurrentStep(Step.SelectTime)}
                            className={`w-full py-4 text-lg font-black border-4 border-black rounded-xl transition-all cursor-pointer ${selectedSkills.length > 0
                                    ? "text-white shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000]"
                                    : "bg-gray-200 text-gray-400 cursor-not-allowed shadow-none"
                                }`}
                            style={
                                selectedSkills.length > 0
                                    ? { backgroundColor: "#4285F4" }
                                    : {}
                            }
                        >
                            {selectedSkills.length > 0
                                ? `CONTINUE WITH ${selectedSkills.length} SKILL${selectedSkills.length > 1 ? "S" : ""} →`
                                : "SELECT AT LEAST ONE SKILL"}
                        </button>
                    </div>
                )}

                {/* ────── STEP 2: Select Time ────── */}
                {currentStep === Step.SelectTime && (
                    <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] rounded-2xl p-6 md:p-10">
                        <h2 className="text-2xl md:text-3xl font-black text-black mb-2">
                            How much time do you have?
                        </h2>
                        <p className="text-sm font-bold text-gray-600 mb-6">
                            You control the time. Not the syllabus.
                        </p>

                        {/* Duration Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                            {[
                                { mins: 30, label: "30 MINS", desc: "Quick focused session", popular: false },
                                { mins: 60, label: "1 HOUR", desc: "Deep dive session", popular: true },
                                { mins: 120, label: "2 HOURS", desc: "Full masterclass", popular: false },
                            ].map(({ mins, label, desc, popular }) => (
                                <button
                                    key={mins}
                                    onClick={() => setDuration(mins)}
                                    className={`relative p-5 border-4 border-black rounded-xl text-left transition-all cursor-pointer hover:-translate-y-1 ${duration === mins
                                            ? "shadow-[6px_6px_0_0_#000]"
                                            : "bg-white shadow-[4px_4px_0_0_#000] hover:shadow-[6px_6px_0_0_#000]"
                                        }`}
                                    style={
                                        duration === mins ? { backgroundColor: "#FFD700" } : {}
                                    }
                                >
                                    {popular && (
                                        <div
                                            className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-black border-2 border-black rounded-full"
                                            style={{ backgroundColor: "#4285F4", color: "white" }}
                                        >
                                            POPULAR
                                        </div>
                                    )}
                                    <div className="text-2xl font-black text-black mb-1">{label}</div>
                                    <div className="text-sm font-bold text-gray-600 mb-3">{desc}</div>
                                    <div
                                        className="text-2xl font-black border-t-2 border-black pt-2"
                                        style={{ color: duration === mins ? "#000" : "#4285F4" }}
                                    >
                                        ${calculatePrice(mins)} USD
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Custom duration */}
                        <div
                            className="p-4 border-4 border-black rounded-xl mb-6 flex items-center gap-4"
                            style={{ backgroundColor: "#F8F9FA" }}
                        >
                            <Clock className="w-6 h-6 text-gray-500 flex-shrink-0" />
                            <div className="flex-1">
                                <div className="text-xs font-black text-gray-500 uppercase mb-1">Custom Duration</div>
                                <input
                                    type="number"
                                    min="15"
                                    max="480"
                                    value={duration}
                                    onChange={(e) => setDuration(Math.max(15, parseInt(e.target.value) || 15))}
                                    className="text-xl font-black text-black w-24 bg-transparent border-b-3 border-black focus:outline-none"
                                />
                                <span className="text-lg font-black text-gray-500 ml-2">minutes</span>
                            </div>
                            <div className="text-right">
                                <div className="text-xs font-black text-gray-500 uppercase">Est. Cost</div>
                                <div className="text-2xl font-black text-black">${calculatePrice(duration)}</div>
                            </div>
                        </div>

                        {/* Summary Banner */}
                        <div
                            className="p-5 border-4 border-black rounded-xl shadow-[4px_4px_0_0_#000] mb-6"
                            style={{ backgroundColor: "#FFD700" }}
                        >
                            <div className="text-xs font-black text-black uppercase mb-2">Session Summary</div>
                            <div className="flex flex-wrap gap-2 mb-2">
                                {selectedSkills.map((s) => (
                                    <span
                                        key={s}
                                        className="px-3 py-1 text-white text-xs font-black border-2 border-black rounded-full"
                                        style={{ backgroundColor: "#000" }}
                                    >
                                        {s}
                                    </span>
                                ))}
                            </div>
                            <div className="text-sm font-black text-black">
                                {selectedLanguage} · {duration} mins · ${calculatePrice(duration)} USD
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-3">
                            <button
                                onClick={() => setCurrentStep(Step.SelectSkills)}
                                className="flex-1 py-4 text-base font-black border-4 border-black rounded-xl bg-white shadow-[4px_4px_0_0_#000] hover:shadow-[2px_2px_0_0_#000] transition-all cursor-pointer"
                            >
                                ← BACK
                            </button>
                            <button
                                onClick={startMatching}
                                className="flex-[2] py-4 text-base font-black border-4 border-black rounded-xl text-white shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all cursor-pointer"
                                style={{ backgroundColor: "#4285F4" }}
                            >
                                MATCH WITH MENTOR →
                            </button>
                        </div>
                    </div>
                )}

                {/* ────── STEP 3: Confirm Match ────── */}
                {currentStep === Step.ConfirmMatch && (
                    <div className="bg-white border-4 border-black shadow-[8px_8px_0_0_#000] rounded-2xl p-6 md:p-10 text-center">
                        {isMatching ? (
                            <div className="py-12">
                                {/* Spinner in site colors */}
                                <div
                                    className="w-20 h-20 border-8 border-black border-t-yellow-400 rounded-full animate-spin mx-auto mb-6"
                                />
                                <h2 className="text-2xl md:text-3xl font-black text-black mb-3">
                                    FINDING YOUR MENTOR...
                                </h2>
                                <p className="text-sm font-bold text-gray-600 max-w-sm mx-auto">
                                    Matching your skills with the best available mentor who speaks{" "}
                                    <span className="font-black text-black">{selectedLanguage}</span>.
                                </p>
                                {/* Animated dots */}
                                <div className="flex justify-center gap-2 mt-6">
                                    {[0, 1, 2].map((i) => (
                                        <div
                                            key={i}
                                            className="w-3 h-3 rounded-full border-2 border-black animate-bounce"
                                            style={{
                                                backgroundColor: "#FFD700",
                                                animationDelay: `${i * 0.15}s`,
                                            }}
                                        />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            matchedMentor && (
                                <div>
                                    {/* Match badge */}
                                    <div
                                        className="inline-block px-4 py-2 text-white font-black text-xs border-3 border-black rounded-full mb-4 shadow-[3px_3px_0_0_#000]"
                                        style={{ backgroundColor: "#2ECC71" }}
                                    >
                                        ✓ MATCH FOUND INSTANTLY!
                                    </div>

                                    <h2 className="text-2xl md:text-3xl font-black text-black mb-8">
                                        YOU&apos;RE ALL SET!
                                    </h2>

                                    {/* Mentor Card */}
                                    <div
                                        className="border-4 border-black shadow-[6px_6px_0_0_#000] rounded-xl p-6 mb-6 text-left max-w-lg mx-auto"
                                        style={{ backgroundColor: "#FFD700" }}
                                    >
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className="relative flex-shrink-0">
                                                <img
                                                    src={matchedMentor.avatar}
                                                    alt={matchedMentor.name}
                                                    className="w-20 h-20 rounded-full border-4 border-black object-cover shadow-[4px_4px_0_0_#000]"
                                                />
                                                <div
                                                    className="absolute -bottom-1 -right-1 w-6 h-6 border-2 border-black rounded-full flex items-center justify-center"
                                                    style={{ backgroundColor: "#2ECC71" }}
                                                >
                                                    <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="text-xl font-black text-black">{matchedMentor.name}</div>
                                                <div className="text-sm font-bold text-gray-700">
                                                    ⭐ {matchedMentor.rating} · {matchedMentor.sessionsCompleted}+ sessions
                                                </div>
                                                <div className="text-xs font-bold text-gray-600 mt-1">
                                                    {matchedMentor.experience} years experience
                                                </div>
                                            </div>
                                        </div>

                                        {/* Session details */}
                                        <div className="bg-white border-3 border-black rounded-xl p-4">
                                            <div className="text-xs font-black text-gray-500 uppercase mb-3">
                                                Session Details
                                            </div>
                                            <div className="space-y-2">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-bold text-gray-600">Skills</span>
                                                    <span className="text-sm font-black text-black text-right max-w-[60%]">
                                                        {selectedSkills.join(", ")}
                                                    </span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-bold text-gray-600">Language</span>
                                                    <span className="text-sm font-black text-black">{selectedLanguage}</span>
                                                </div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-bold text-gray-600">Duration</span>
                                                    <span className="text-sm font-black text-black">{duration} minutes</span>
                                                </div>
                                                <div className="border-t-2 border-black pt-2 flex justify-between items-center">
                                                    <span className="text-sm font-black text-black">Total</span>
                                                    <span className="text-xl font-black" style={{ color: "#4285F4" }}>
                                                        ${calculatePrice(duration)} USD
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Join button */}
                                    <a
                                        href={matchedMentor.meetLink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block w-full max-w-lg mx-auto py-5 text-xl font-black border-4 border-black rounded-xl text-white shadow-[6px_6px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] transition-all cursor-pointer mb-4"
                                        style={{ backgroundColor: "#4285F4" }}
                                    >
                                        JOIN LIVE GOOGLE MEET →
                                    </a>

                                    <p className="text-sm font-bold text-gray-500 italic mb-6">
                                        &ldquo;Ordering an Uber, but for AI learning.&rdquo;
                                    </p>

                                    <button
                                        onClick={() => {
                                            setCurrentStep(Step.SelectSkills);
                                            setMatchedMentor(null);
                                            setSelectedSkills([]);
                                            setDuration(60);
                                        }}
                                        className="font-black text-sm underline underline-offset-2 text-black hover:text-blue-600 transition-colors cursor-pointer"
                                    >
                                        ← Book another session
                                    </button>
                                </div>
                            )
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}

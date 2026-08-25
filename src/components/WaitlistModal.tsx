import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle, Loader2 } from "lucide-react";





const GOOGLE_SHEET_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbxsVU0I9bqndVI2yKaBWgIOhRtADInZ4UU8A5EnCLnmiou91QgDoeGEtxoKJyo6nYrT/exec";

type WaitlistModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

export function WaitlistModal({ isOpen, onClose }: WaitlistModalProps) {
  const [step, setStep] = useState<"form" | "loading" | "success" | "error">("form");
  const [errorMsg, setErrorMsg] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    lookingFor: "",
    existingBuilding: "",
    buildingDescription: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("loading");
    setErrorMsg("");

    try {
      const res = await fetch("https://script.google.com/macros/s/AKfycby5zKtFnikB2zfR976bMxEERBq86JEPVOGfQMPAthalMBHNiBfTARXZbdkTF7a7rh4T/exec", {
        method: "POST",
        headers: {
        "Content-Type": "text/plain;charset=utf-8",
      },
        body: JSON.stringify(formData),
      });
    const data = await res.json();

    if (res.ok) {
      setStep("success");
    } else {
      if (data.error === "already_registered") {
        setErrorMsg("This email is already on the waitlist. We'll be in touch soon!");
      } else {
        setErrorMsg(data.error || "Something went wrong. Please try again.");
      }
      setStep("error");
    }
  } catch (error) {
    setErrorMsg("Unable to connect. Please check your connection and try again.");
    setStep("error");
  }
};

const handleBackToForm = () => {
  setStep("form");
};

return (
  <AnimatePresence>
    {isOpen && (
      <>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        />
        <div className="fixed inset-0 overflow-y-auto z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-white dark:bg-zinc-950 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden border border-zinc-200 dark:border-zinc-800"
          >
            <div className="flex justify-between items-center p-6 border-b border-zinc-100 dark:border-zinc-900">
              <div className="flex items-center gap-2">
                <img src="/logo.svg" alt="Veyra Logo" width="20" height="20" className="dark:invert" />
                <span className="font-semibold text-zinc-900 dark:text-white">Join Early Access</span>
              </div>
              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {step === "form" && (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-shadow"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-shadow"
                    />
                  </div>

                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      What best describes you? <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="role"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-shadow appearance-none"
                    >
                      <option value="" disabled>Select an option</option>
                      <option value="Founder">Founder</option>
                      <option value="Developer">Developer</option>
                      <option value="Designer">Designer</option>
                      <option value="Product Builder">Product Builder</option>
                      <option value="AI Builder">AI Builder</option>
                      <option value="Student">Student</option>
                      <option value="Creator">Creator</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lookingFor" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      What are you looking for? <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="lookingFor"
                      required
                      value={formData.lookingFor}
                      onChange={(e) => setFormData({ ...formData, lookingFor: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-shadow appearance-none"
                    >
                      <option value="" disabled>Select an option</option>
                      <option value="Cofounder">Cofounder</option>
                      <option value="Developer">Developer</option>
                      <option value="Designer">Designer</option>
                      <option value="Product">Product</option>
                      <option value="Marketing / Growth">Marketing / Growth</option>
                      <option value="Industry Expertise">Industry Expertise</option>
                      <option value="Collaborators">Collaborators</option>
                      <option value="Not sure yet">Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="existingBuilding" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                      Do you already have something you're building? <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="existingBuilding"
                      required
                      value={formData.existingBuilding}
                      onChange={(e) => setFormData({ ...formData, existingBuilding: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-shadow appearance-none"
                    >
                      <option value="" disabled>Select an option</option>
                      <option value="Yes, I have an idea">Yes, I have an idea</option>
                      <option value="Yes, I'm already building">Yes, I'm already building</option>
                      <option value="Not yet — I want to join someone else's project">Not yet — I want to join someone else's project</option>
                      <option value="I'm not sure yet">I'm not sure yet</option>
                    </select>
                  </div>

                  {(formData.existingBuilding === "Yes, I have an idea" || formData.existingBuilding === "Yes, I'm already building") && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="overflow-hidden"
                    >
                      <label htmlFor="buildingDescription" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                        What are you building? <span className="text-zinc-400 font-normal">(Optional)</span>
                      </label>
                      <textarea
                        id="buildingDescription"
                        rows={2}
                        value={formData.buildingDescription}
                        onChange={(e) => setFormData({ ...formData, buildingDescription: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-white transition-shadow resize-none"
                      ></textarea>
                    </motion.div>
                  )}

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 text-base font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-zinc-500 focus:ring-offset-2 dark:focus:ring-offset-black hover:bg-zinc-800 dark:hover:bg-zinc-100"
                    >
                      Request Early Access
                    </button>
                  </div>
                </form>
              )}

              {step === "loading" && (
                <div className="py-20 flex flex-col items-center justify-center text-center">
                  <Loader2 className="w-10 h-10 text-zinc-900 dark:text-white animate-spin mb-6" />
                  <h3 className="text-xl font-semibold text-zinc-900 dark:text-white mb-2">Joining waitlist...</h3>
                </div>
              )}

              {step === "success" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-500 mb-6">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">You're on the list.</h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-sm">
                    We're building Veyra with early builders like you. We'll reach out when early access opens.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-8 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-medium hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                  >
                    Close
                  </button>
                </motion.div>
              )}

              {step === "error" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center justify-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-500 mb-6">
                    <X className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-3">
                    {errorMsg.includes("already on the waitlist") ? "Already Registered" : "Something went wrong"}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-sm">
                    {errorMsg}
                  </p>
                  <button
                    onClick={errorMsg.includes("already on the waitlist") ? onClose : handleBackToForm}
                    className="px-8 py-3 rounded-xl bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-white font-medium hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {errorMsg.includes("already on the waitlist") ? "Close" : "Try Again"}
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </>
    )}
  </AnimatePresence>
);
}

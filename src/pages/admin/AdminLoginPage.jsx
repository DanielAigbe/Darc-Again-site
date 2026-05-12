import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Settings, Eye, EyeOff } from "lucide-react";

const ADMIN_PIN = "2024";

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState("");
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const auth = localStorage.getItem("darcAdminAuth");
    if (auth === "true") {
      navigate("/admin/dashboard");
    }
  }, [navigate]);

  const handlePinSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setPinError(false);

    await new Promise((resolve) => setTimeout(resolve, 500));

    if (pin === ADMIN_PIN) {
      localStorage.setItem("darcAdminAuth", "true");
      navigate("/admin/dashboard");
    } else {
      setPinError(true);
      setPin("");
    }
    setIsLoading(false);
  };

  return (
    <div className="bg-ivory dark:bg-background min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-card border border-taupe/20 dark:border-border p-8 md:p-12 max-w-md w-full text-center"
      >
        <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/10 flex items-center justify-center">
          <Settings className="w-8 h-8 text-gold" />
        </div>
        
        <h1 className="font-heading text-2xl md:text-3xl text-ink dark:text-foreground mb-2">
          DARĆ AGAIN
        </h1>
        <p className="font-body text-[13px] text-ink/50 dark:text-muted-foreground/70 mb-2">
          Admin Dashboard
        </p>
        <p className="font-body text-[12px] text-ink/40 dark:text-muted-foreground/50 mb-8">
          Enter your PIN to manage your elegant empire
        </p>

        <form onSubmit={handlePinSubmit} className="space-y-4">
          <div className="relative">
            <input
              type={showPin ? "text" : "password"}
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setPinError(false);
              }}
              placeholder="Enter PIN"
              maxLength={6}
              className={`w-full bg-transparent border px-6 py-4 font-body text-2xl text-center tracking-[0.5em] text-ink dark:text-foreground placeholder-ink/20 dark:placeholder-muted-foreground/30 focus:outline-none transition-colors ${
                pinError
                  ? "border-red-500"
                  : "border-taupe/30 dark:border-border focus:border-gold"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPin(!showPin)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/40 hover:text-gold transition-colors"
            >
              {showPin ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
          
          {pinError && (
            <p className="text-red-500 text-[11px] mt-2 font-body">
              Incorrect PIN. Please try again.
            </p>
          )}
          
          <button
            type="submit"
            disabled={isLoading || pin.length < 4}
            className="w-full bg-ink dark:bg-foreground text-ivory dark:text-background py-4 font-body text-[11px] tracking-[0.25em] uppercase hover:bg-ink/85 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-ivory/30 border-t-ivory rounded-full animate-spin" />
            ) : (
              "Access Dashboard"
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-taupe/10 dark:border-border">
          <Link
            to="/"
            className="font-body text-[11px] text-ink/40 hover:text-gold transition-colors"
          >
            ← Back to site
          </Link>
        </div>
        
        <p className="mt-4 font-body text-[10px] text-ink/30 dark:text-muted-foreground/30">
          Demo PIN: 2024
        </p>
      </motion.div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ArrowRight, Check } from 'lucide-react';
import { sendContactEmail } from '@/lib/emailConfig';

export default function ContactTerminal({ businesses }) {
  const [time, setTime] = useState(new Date());
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedInterest, setSelectedInterest] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSent, setIsSent] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSending(true);
    setError('');
    try {
      await sendContactEmail({
        ...formData,
        interest: selectedInterest || 'General'
      });
      setIsSent(true);
    } catch (err) {
      setError('Failed to send message. Please try again.');
      console.error('Email error:', err);
    } finally {
      setIsSending(false);
    }
  };

  const interests = businesses.length > 0
    ? businesses.map(b => b.name)
    : ['General Inquiry'];

  return (
    <section className="min-h-screen flex flex-col justify-center px-4 md:px-8 lg:px-16 py-24 border-t border-foreground/10 relative">
      {/* Background clock */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
        <span 
          className="font-mono text-foreground/[0.03] leading-none"
          style={{ fontSize: 'clamp(6rem, 20vw, 20rem)' }}
        >
          {time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })}
        </span>
      </div>

      <div className="max-w-screen-xl mx-auto w-full relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-px bg-foreground/30" />
          <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
            Contact Terminal
          </span>
        </div>

        <AnimatePresence mode="wait">
          {!isFormOpen && !isSent ? (
            <motion.div
              key="cta"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <button
                onClick={() => setIsFormOpen(true)}
                className="group text-left w-full focus-visible:ring-2 focus-visible:ring-foreground"
              >
                <h2 
                  className="font-display font-light text-foreground leading-[0.9] transition-colors duration-300 group-hover:text-muted-foreground"
                  style={{ fontSize: 'clamp(2.5rem, 8vw, 8rem)' }}
                >
                  Start a<br />conversation
                </h2>
                <div className="flex items-center gap-3 mt-8">
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-2 transition-transform duration-300" />
                  <span className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground">
                    Get in touch
                  </span>
                </div>
              </button>
            </motion.div>
          ) : isSent ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="py-20"
            >
              <div className="flex items-center gap-4 mb-6">
                <Check className="w-6 h-6 text-foreground" />
                <span className="font-mono text-sm tracking-wider uppercase text-foreground">Message Sent</span>
              </div>
              <p className="font-display text-3xl md:text-5xl font-light text-foreground leading-tight">
                We'll be in touch shortly.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="font-display text-3xl md:text-5xl font-light text-foreground leading-tight mb-12">
                What are you interested in?
              </h2>

              <div className="flex flex-wrap gap-3 mb-12">
                {interests.map((interest) => (
                  <button
                    key={interest}
                    onClick={() => setSelectedInterest(interest)}
                    className={`px-5 py-2.5 font-mono text-xs tracking-wider uppercase border transition-all duration-300 focus-visible:ring-2 focus-visible:ring-foreground ${
                      selectedInterest === interest
                        ? 'bg-foreground text-background border-foreground'
                        : 'bg-transparent text-foreground border-foreground/20 hover:border-foreground/60'
                    }`}
                  >
                    {interest}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl">
                <div>
                  <label className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-2">
                    Name
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="bg-transparent border-foreground/20 font-mono text-sm focus-visible:ring-foreground rounded-none"
                    required
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-2">
                    Email
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="bg-transparent border-foreground/20 font-mono text-sm focus-visible:ring-foreground rounded-none"
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground block mb-2">
                    Message
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="bg-transparent border-foreground/20 font-mono text-sm min-h-[120px] focus-visible:ring-foreground rounded-none"
                    required
                  />
                </div>
                <div className="md:col-span-2 flex items-center gap-4">
                  <Button
                    type="submit"
                    disabled={isSending || !selectedInterest}
                    className="bg-foreground text-background hover:bg-foreground/80 font-mono text-xs tracking-wider uppercase px-8 py-3 rounded-none"
                  >
                    {isSending ? 'Sending...' : 'Send Message'}
                  </Button>
                  <button
                    type="button"
                    onClick={() => { setIsFormOpen(false); setSelectedInterest(null); }}
                    className="font-mono text-xs tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors focus-visible:ring-2 focus-visible:ring-foreground"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer meta */}
        <div className="mt-24 pt-8 border-t border-foreground/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            © {new Date().getFullYear()} The Group
          </span>
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            {time.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </span>
        </div>
      </div>
    </section>
  );
}
'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Shield, CheckCircle, Send, Loader2 } from 'lucide-react';

export default function LeadGenForm() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <section id="contact-form" className="relative py-20 overflow-hidden">
            {/* Background with Gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/80 to-background" />

            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Text / Value Prop */}
                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <span className="text-accent font-bold uppercase tracking-wider text-sm mb-2 block">Powered by Bornman Marlow Inc.</span>
                            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                                Helping South Africans faced with <span className="text-accent">Legal Problems.</span>
                            </h2>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                For most, it is financially impossible to employ the services of a lawyer. Your subscription entitles you to unlimited, professional legal advice.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {[
                                    'No additional charges',
                                    'Any topic of the Law',
                                    'Confidential',
                                    'Reliability & Results',
                                    'Unlimited Advice',
                                    'Professional Attorneys'
                                ].map((feature) => (
                                    <div key={feature} className="flex items-center gap-2 text-muted-foreground">
                                        <CheckCircle className="w-5 h-5 text-accent" />
                                        <span>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>

                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-foreground/5 backdrop-blur-md border border-border rounded-2xl p-8 shadow-2xl"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <Shield className="w-8 h-8 text-accent" />
                            <h3 className="text-2xl font-bold text-foreground">Get Legal Protection</h3>
                        </div>

                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12 space-y-4"
                            >
                                <CheckCircle className="w-16 h-16 text-accent mx-auto" />
                                <h4 className="text-2xl font-bold text-foreground">Message Sent!</h4>
                                <p className="text-muted-foreground">An advisor will contact you shortly.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-accent font-bold hover:underline"
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        ) : (
                            <>
                                <p className="text-muted-foreground text-sm mb-8">
                                    Fill in your details and an advisor will contact you shortly.
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-muted-foreground uppercase">Full Name</label>
                                        <input
                                            required
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-muted-foreground uppercase">Email</label>
                                            <input
                                                required
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                                placeholder="john@example.com"
                                            />
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold text-muted-foreground uppercase">Phone</label>
                                            <input
                                                type="tel"
                                                value={formData.phone}
                                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                                placeholder="082 123 4567"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <label className="text-xs font-bold text-muted-foreground uppercase">How can we help?</label>
                                        <textarea
                                            required
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                            rows={3}
                                            placeholder="I need help with..."
                                        />
                                    </div>

                                    {status === 'error' && (
                                        <p className="text-red-400 text-sm">Oops! Something went wrong. Please try again.</p>
                                    )}

                                    <button
                                        disabled={status === 'loading'}
                                        type="submit"
                                        className="w-full bg-accent hover:bg-yellow-500 disabled:bg-gray-600 text-primary font-bold py-4 rounded-lg shadow-lg hover:shadow-accent/20 transition-all duration-300 flex items-center justify-center gap-2 mt-4"
                                    >
                                        {status === 'loading' ? (
                                            <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                                        ) : (
                                            <>Get Covered Now <Send className="w-4 h-4" /></>
                                        )}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}


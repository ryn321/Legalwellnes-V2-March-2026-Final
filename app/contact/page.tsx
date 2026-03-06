'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import { motion } from 'framer-motion';

export default function ContactPage() {
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: 'general',
        message: ''
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    message: `[Subject: ${formData.subject}] \n\n${formData.message}`
                }),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', subject: 'general', message: '' });
            } else {
                setStatus('error');
            }
        } catch {
            setStatus('error');
        }
    };

    return (
        <div className="pb-20">
            <PageHero
                title="Get in Touch"
                subtitle="We are here to listen and provide the legal support you need. Reach out today."
                backgroundImage="/assets/hero-contact.png"
            />

            <section className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-foreground">Contact Information</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Our dedicated team is ready to assist you. Whether you have a specific legal question or need to schedule a consultation, we look forward to hearing from you.
                            </p>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center text-accent shrink-0">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-foreground">Visit Us</h3>
                                    <p className="text-muted-foreground">Block B, 300 Middel & Veale Street</p>
                                    <p className="text-muted-foreground">Nieuw Muckleneuk</p>
                                    <p className="text-muted-foreground">Pretoria, 0181</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center text-accent shrink-0">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-foreground">Call Us</h3>
                                    <p className="text-muted-foreground">012 054 5285</p>
                                    <p className="text-sm text-muted-foreground">Mon - Fri, 8am - 5pm</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-full bg-foreground/5 flex items-center justify-center text-accent shrink-0">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h3 className="text-lg font-bold text-foreground">Email Us</h3>
                                    <p className="text-muted-foreground">client@legalwellness.co.za</p>
                                    <p className="text-sm text-muted-foreground">We respond within 24 hours.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-foreground/5 border border-border rounded-2xl p-8 backdrop-blur-sm">
                        {status === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-center py-12 space-y-4"
                            >
                                <CheckCircle className="w-16 h-16 text-accent mx-auto" />
                                <h4 className="text-2xl font-bold text-foreground">Message Sent!</h4>
                                <p className="text-muted-foreground">We will respond to your inquiry within 24 hours.</p>
                                <button
                                    onClick={() => setStatus('idle')}
                                    className="text-accent font-bold hover:underline"
                                >
                                    Send another message
                                </button>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="name" className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Name</label>
                                        <input
                                            required
                                            type="text"
                                            id="name"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                            placeholder="John Doe"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Email</label>
                                        <input
                                            required
                                            type="email"
                                            id="email"
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="subject" className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Subject</label>
                                    <select
                                        id="subject"
                                        value={formData.subject}
                                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                    >
                                        <option value="general">General Inquiry</option>
                                        <option value="consultation">Request Consultation</option>
                                        <option value="consumer">Consumer Matter</option>
                                        <option value="mva">MVA Claim</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="message" className="text-sm font-bold text-muted-foreground uppercase tracking-wide">Message</label>
                                    <textarea
                                        required
                                        id="message"
                                        rows={5}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-accent transition-colors"
                                        placeholder="How can we help you?"
                                    />
                                </div>

                                {status === 'error' && (
                                    <p className="text-red-400 text-sm">Oops! Something went wrong. Please try again.</p>
                                )}

                                <button
                                    disabled={status === 'loading'}
                                    type="submit"
                                    className="w-full bg-gradient-to-r from-accent to-yellow-600 disabled:from-gray-600 disabled:to-gray-700 text-white font-bold py-4 rounded-lg hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all duration-300 uppercase tracking-wide flex items-center justify-center gap-2"
                                >
                                    {status === 'loading' ? (
                                        <><Loader2 className="w-5 h-5 animate-spin" /> Sending...</>
                                    ) : (
                                        <>Send Message <Send className="w-5 h-5" /></>
                                    )}
                                </button>
                            </form>
                        )}
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-20 h-80 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-500">
                    <iframe
                        title="Legal Wellness Location Map"
                        src="https://maps.google.com/maps?q=-25.7705721,28.2328217&z=15&output=embed"
                        width="100%"
                        height="100%"
                        className="border-0"
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                </div>
            </section>
        </div>
    );
}

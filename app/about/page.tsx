'use client';

import { motion } from 'framer-motion';
import { Target, Heart, Award } from 'lucide-react';
import { StitchCard } from '@/components/ui/StitchCard';
import PageHero from '@/components/ui/PageHero';


export default function AboutPage() {
    const values = [
        {
            title: 'Integrity',
            description: 'We uphold the highest ethical standards in every action and decision.',
            icon: Award
        },
        {
            title: 'Empathy',
            description: 'Understanding your situation is the first step to resolving it.',
            icon: Heart
        },
        {
            title: 'Excellence',
            description: 'We strive for perfection in our legal practice and client service.',
            icon: Target
        }
    ];

    return (
        <div className="pb-20">
            <PageHero
                title="About Legal Wellness"
                subtitle="Dignity. Integrity. Excellence. We are more than just a law firm; we are your partners in navigating life's legal complexities."
                backgroundImage="/assets/hero-about.png"
            />

            {/* Mission */}
            <section className="container mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="h-full"
                    >
                        <div className="relative h-full">
                            <div className="absolute inset-0 bg-accent blur-3xl opacity-20" />
                            <div className="relative bg-foreground/5 border border-border rounded-2xl p-10 backdrop-blur-sm h-full flex flex-col justify-center">
                                <h2 className="text-3xl font-bold text-foreground mb-6">Our Mission</h2>
                                <p className="text-muted-foreground leading-relaxed mb-6">
                                    Legal Wellness is a product of <strong className="text-accent">Bornman Marlow Inc. Attorneys</strong>, distributed by <strong className="text-accent">Finwell Legal Services</strong>. Our mission is to provide accessible, high-quality legal services that empower South Africans who would otherwise find it financially impossible to employ a lawyer.
                                </p>
                                <p className="text-muted-foreground leading-relaxed">
                                    We combine the deep legal expertise of a Pretoria-based firm with a compassionate approach, ensuring that every member has unlimited access to professional legal advice on any topic of law.
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        {values.map((value, idx) => (
                            <StitchCard
                                key={value.title}
                                {...value}
                                delay={idx * 0.1}
                                className="h-auto"
                            />
                        ))}
                    </motion.div>
                </div>
            </section>


        </div>
    );
}

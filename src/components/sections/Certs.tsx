"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, BookOpen, CheckCircle2, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

export const Certs = () => (
  <section id="certs" className="space-y-16 px-6 lg:px-20 xl:px-32">
    <SectionHeader title="VALIDATION LAYERS" subtitle="Certifications & Learning" number="4" icon={<ShieldCheck className="w-7 h-7" />} description="Tools, Certifications & Tech Stack" />

    <div className="grid md:grid-cols-2 gap-12">
      <div className="space-y-8">
        <div className="p-8 border border-border bg-card relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 bg-muted border-l border-b border-border font-mono text-[9px] uppercase tracking-widest opacity-50">
            Learning_Mindset
          </div>
          <div className="space-y-4">
            <p className="text-base leading-relaxed text-muted-foreground">
              My learning approach combines structured training with hands-on experimentation. Certifications and guided programs establish foundational knowledge, which is then validated through real implementations and system-level projects.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Learning is treated as an iterative engineering process — concepts are first understood theoretically, then applied in controlled environments, and finally refined through real-world troubleshooting scenarios.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Rather than focusing on rapid course completion, emphasis is placed on developing deep conceptual clarity, operational confidence, and the ability to diagnose complex system behaviors.
            </p>
            <p className="text-base leading-relaxed text-muted-foreground">
              Continuous self-directed exploration ensures that learning remains aligned with evolving industry practices and modern cloud technologies.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-1.5 bg-primary" />
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-[0.3em] opacity-40 text-foreground">Applied Methodology</h4>
          </div>
          <div className="space-y-3">
            <p className="text-sm text-muted-foreground leading-relaxed">
              I prioritize applied learning — concepts are reinforced only after they are implemented, tested, and refined within practical environments. This ensures long-term understanding rather than short-term memorization.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Each learning cycle typically follows a structured validation process: architecture design, hands-on implementation, failure analysis, optimization, and documentation of lessons learned.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Systems are regularly stress-tested through simulated deployment scenarios, monitoring setups, and troubleshooting exercises to build operational resilience.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              This methodology fosters an engineering mindset that values reliability, repeatability, and continuous improvement over theoretical knowledge alone.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {[
          {
            title: "AWS Certified Solutions Architect – Associate",
            org: "Amazon Web Services // 2024",
            status: "Industry Certified",
            desc: "Industry-recognized certification validating expertise in cloud architecture design, scalable infrastructure solutions, high availability systems, and AWS best practices."
          },
          {
            title: "AWS & DevOps Professional Training Program",
            org: "Structured Certification Track",
            status: "Completed",
            desc: "Completed an intensive professional training program covering cloud infrastructure provisioning, CI/CD automation, containerization, Kubernetes fundamentals, and DevOps operational practices."
          },
          {
            title: "Diploma in AWS with Python",
            org: "Academic Certification Program",
            status: "Completed",
            desc: "Completed a structured diploma program focused on AWS service fundamentals, Python-based automation, cloud architecture concepts, and practical system implementation techniques."
          }
        ].map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ x: 20, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ delay: i * 0.1 }}
            className="p-6 border border-border bg-muted/20 group hover:bg-muted/50 transition-colors space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 sm:gap-6">
                <div className="p-3 bg-background border border-border text-primary group-hover:scale-110 transition-transform">
                  <Award className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold uppercase tracking-tight">{cert.title}</h4>
                  <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{cert.org}</p>
                </div>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1 border border-primary/20 bg-primary/5">
                <CheckCircle2 className="w-3 h-3 text-primary" />
                <span className="text-[9px] font-mono font-bold text-primary uppercase">{cert.status}</span>
              </div>
            </div>
            {cert.desc && (
              <p className="text-xs text-muted-foreground leading-relaxed pl-0 sm:pl-16">{cert.desc}</p>
            )}
          </motion.div>
        ))}

        <div className="p-6 border border-dashed border-border flex items-start gap-3 sm:gap-6 opacity-40 grayscale group hover:grayscale-0 hover:opacity-100 transition-all cursor-default">
          <div className="p-3 bg-background border border-border">
            <BookOpen className="w-5 h-5" />
          </div>
          <div className="space-y-2">
            <h4 className="text-sm font-bold uppercase tracking-tight italic">Continuous Learning Queue</h4>
            <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">Active Focus Areas</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Ongoing learning priorities include advanced observability engineering, platform security practices, Kubernetes architecture optimization, and scalable cloud-native system design.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

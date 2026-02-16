"use client";

import React from "react";
import { ShieldCheck, Target, Zap, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

export const About = () => (
  <section id="about" className="relative px-6 lg:px-20 xl:px-32">
    <SectionHeader title="ENGINEERING IDENTITY" subtitle="Mindset & Intent" number="1" icon={<Terminal className="w-7 h-7" />} description="Professional Profile & Technical Background" />
    <div className="grid md:grid-cols-2 gap-12 md:gap-24 items-start">
      <div className="space-y-12">
        <div className="p-10 border border-border bg-card relative group overflow-hidden card-elevated-lg rounded-modern-lg">
          <div className="absolute inset-0 bg-blueprint opacity-[0.03] pointer-events-none" />
          <div className="absolute top-0 right-0 p-3 font-mono text-[9px] text-muted-foreground uppercase tracking-widest border-l border-b border-border bg-muted/50">
            SYS_SPEC: DEVOPS-PLATFORM
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-transparent" />

          <p className="text-2xl leading-[1.4] font-medium tracking-tight">
            A self-driven <span className="text-primary font-bold">DevOps and platform-focused engineer</span> dedicated to building reliable, automated, and scalable cloud systems.
          </p>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed">
          <p>
            The learning approach has been strongly hands-on and project-driven, centered on understanding how real-world systems are designed, deployed, and operated in production environments.
          </p>
          <p>
            Rather than focusing solely on application development, the primary interest lies in the engineering layers that ensure system dependability — infrastructure architecture, automation pipelines, observability, security practices, and operational stability.
          </p>
          <p>
            Complex systems are approached by breaking them down, identifying potential failure points, and iteratively improving reliability through better design and automation.
          </p>
          <p>
            Engineering decisions are guided by a production-first mindset, ensuring that systems remain stable, observable, and maintainable under real-world conditions.
          </p>
          <p>
            Manual processes are continuously evaluated and replaced with automation to improve consistency, efficiency, and operational confidence.
          </p>
          <p>
            Work consistently reflects a strong bias toward clarity, simplicity, and long-term system reliability, even when developing experimental environments.
          </p>
        </div>
      </div>

      <div className="space-y-10">
        <div className="space-y-6">
          <h3 className="text-xs font-mono font-bold uppercase tracking-[0.3em] text-accent flex items-center gap-2">
            <Target className="w-4 h-4" /> Engineering Philosophy
          </h3>
          <p className="text-xl sm:text-2xl leading-relaxed text-foreground font-display italic font-black uppercase">
            "Strong systems are built through <span className="text-primary">automation</span>, <span className="text-primary">observability</span>, and <span className="text-primary">continuous iteration</span>."
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          <div className="p-8 bg-muted/30 border border-border relative group hover:border-primary/50 transition-colors card-elevated rounded-modern">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-background border border-border text-primary">
                <Zap className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest opacity-50">Operational_Bias</h4>
                <p className="text-sm font-medium leading-relaxed">
                  A relentless focus on the foundational layers that ensure application uptime, security, and long-term scalability.
                </p>
              </div>
            </div>
          </div>

          <div className="p-8 bg-muted/50 border border-border relative card-elevated rounded-modern">
            <div className="absolute -top-3 -left-3 w-6 h-6 border-t-2 border-l-2 border-primary" />
            <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b-2 border-r-2 border-accent" />

            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="w-5 h-5 text-primary" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-bold opacity-40">Journey_Mindset</span>
            </div>
            <p className="text-base font-mono leading-relaxed italic text-foreground/80">
              Concepts are reinforced only after they are implemented, tested, and refined in practical environments.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

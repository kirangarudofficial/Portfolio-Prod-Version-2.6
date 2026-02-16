"use client";

import React from "react";
import { Cloud, Bot, Rocket, Server, GitBranch, Shield, Sparkles, Terminal, Globe, Layers, Zap, Lock, Activity, Brain, Box, Database, Network } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";

const services = [
  {
    id: "01",
    title: "AWS Cloud & DevOps Engineering",
    icon: Cloud,
    color: "primary",
    items: [
      { label: "Cloud Architecture: Designing and deploying high-availability, production-grade environments on AWS using EKS", icon: Brain },
      { label: "Kubernetes Orchestration: Managing complex microservices deployments and cluster lifecycles across containerized environments", icon: Box },
      { label: "CI/CD Automation: Building robust pipelines to automate the delivery lifecycle from source control to live production", icon: Zap },
      { label: "Infrastructure as Code: Provisioning repeatable, secure, and version-controlled cloud infrastructure using industry-standard practices", icon: Terminal },
      { label: "Certified Expertise: Applying professional architectural patterns as an AWS Certified Solutions Architect – Associate", icon: Shield },
    ],
  },
  {
    id: "02",
    title: "AI-Driven Systems & Workflows",
    icon: Bot,
    color: "accent",
    items: [
      { label: "Self-Hosted AI Infrastructure: Deploying and optimizing open-source LLM platforms on private Kubernetes clusters", icon: Server },
      { label: "Cost-Optimized Engineering: Designing high-performance AI systems tailored for resource-constrained environments like college computer labs", icon: Brain },
      { label: "AI-Assisted Productivity: Developing custom engineering workflows and automation tools to accelerate development cycles", icon: Zap },
      { label: "System Exploration: Leveraging AI to analyze, document, and improve complex architecture patterns and system logic", icon: Bot },
    ],
  },
  {
    id: "03",
    title: "System Interface & Web Development",
    icon: Rocket,
    color: "primary",
    items: [
      { label: "Modern Frontends: Crafting performant, responsive user interfaces using Next.js to interact with complex platform backends", icon: Globe },
      { label: "Scalable Backends: Building robust API gateways and inter-service communication using NestJS and Node.js", icon: Network },
      { label: "Data Strategy: Managing persistent state and distributed caching across PostgreSQL and MongoDB environments", icon: Database },
      { label: "Interface Reliability: Bridging the gap between deep infrastructure and the user through clean, functional design", icon: Rocket },
    ],
  },
  {
    id: "04",
    title: "Security & DevSecOps",
    icon: Shield,
    color: "accent",
    items: [
      { label: "Network Hardening: Implementing secure communication protocols and private network access for localized lab environments", icon: Lock },
      { label: "Identity Management: Integrating robust authentication and authorization layers across distributed platforms", icon: Shield },
      { label: "Compliance Engineering: Ensuring system architectures meet security standards for student and professional environments", icon: Lock },
    ],
  },
  {
    id: "05",
    title: "Platform Observability",
    icon: Terminal,
    color: "primary",
    items: [
      { label: "Service Monitoring: Implementing health checks and performance tracking for large-scale ecosystems with 50+ services", icon: Activity },
      { label: "Log Aggregation: Managing distributed logging systems to maintain visibility into microservice interactions", icon: Database },
      { label: "System Reliability: Proactively identifying and resolving infrastructure bottlenecks to ensure 99.9% uptime", icon: Activity },
    ],
  },
];

export const Services = () => (
  <section id="services" className="relative px-6 lg:px-20 xl:px-32">
    <SectionHeader title="OPERATIONAL SCOPE" subtitle="Engineering Capabilities" number="2" icon={<Layers className="w-7 h-7" />} description="Core Skills & Technical Expertise" />

    <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 xl:gap-12">
      {services.map((service) => {
        const IconComponent = service.icon;
        return (
          <div
            key={service.id}
            className="group relative bg-card border border-border p-8 hover:border-primary/50 transition-all duration-300 card-elevated rounded-modern hover:shadow-lg"
          >
            <div className="absolute inset-0 bg-blueprint opacity-[0.02] pointer-events-none" />
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="absolute top-4 right-4 font-mono text-[10px] text-muted-foreground tracking-widest">
              {service.id}
            </div>

            <div className={`inline-flex p-4 border border-border bg-muted/30 mb-6 text-${service.color}`}>
              <IconComponent className="w-6 h-6" />
            </div>

            <h3 className="text-lg font-bold tracking-tight mb-6 pr-8 leading-tight">
              {service.title}
            </h3>

            <ul className="space-y-3">
              {service.items.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors">
                    <ItemIcon className="w-4 h-4 mt-0.5 text-primary/60 flex-shrink-0" />
                    <span>{item.label}</span>
                  </li>
                );
              })}
            </ul>

            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
          </div>
        );
      })}
    </div>

    <div className="mt-12 p-6 border border-dashed border-border bg-muted/20 relative">
      <div className="absolute -top-3 left-6 px-3 bg-background font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        SYS_NOTE
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">
        These domains represent my commitment to building resilient, automated, and scalable systems. My approach prioritizes infrastructure stability and developer productivity over simple application delivery.
      </p>
    </div>
  </section>
);

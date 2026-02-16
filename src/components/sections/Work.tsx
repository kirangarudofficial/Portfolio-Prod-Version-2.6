"use client";

import React, { useState } from "react";
import { Server, Bot, Sparkles, Terminal as TerminalIcon, Info, Brain, Zap, Lock, Activity, Rocket, Database, Network, Cloud, Box } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const getResponsibilityIcon = (text: string): LucideIcon => {
  const t = text.toLowerCase();
  if (t.includes('architecture') || t.includes('design') || t.includes('domain-driven')) return Brain;
  if (t.includes('ci/cd') || t.includes('pipeline') || t.includes('automation') || t.includes('gitops')) return Zap;
  if (t.includes('security') || t.includes('access') || t.includes('secret') || t.includes('policy')) return Lock;
  if (t.includes('monitoring') || t.includes('observability') || t.includes('logging') || t.includes('alert')) return Activity;
  if (t.includes('deployment') || t.includes('deploy') || t.includes('provisioning') || t.includes('scaling') || t.includes('scalable')) return Rocket;
  if (t.includes('database') || t.includes('data') || t.includes('backup') || t.includes('storage') || t.includes('stateful')) return Database;
  if (t.includes('network') || t.includes('subnet') || t.includes('gateway') || t.includes('communication') || t.includes('routing')) return Network;
  if (t.includes('kubernetes') || t.includes('namespace') || t.includes('container') || t.includes('cluster')) return Box;
  if (t.includes('cloud') || t.includes('aws') || t.includes('infrastructure')) return Cloud;
  return Zap;
};
import { SectionHeader } from "@/components/SectionHeader";
import { PipelineVisual } from "@/components/PipelineVisual";
import { DiagramViewer } from "@/components/DiagramViewer";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: "learnsphere-testing",
    number: "01",
    role: "LEARNSPHERE",
    title: "Testing Environment Version",
    subtitle: "Testing Environment Version",
    proves: "Single-AZ Deployment Simulation",
    description: "LearnSphere is a cloud-based learning platform developed as a real-world deployment simulation to understand how modern distributed systems operate in controlled environments. The platform is built using a microservices architecture where each service is independently containerized and deployed, enabling modular development of features such as user management, course delivery, video processing, analytics, and system monitoring.\n\nThe infrastructure is designed for a single AWS region and single Availability Zone to replicate real deployment workflows while keeping resource usage optimized for testing purposes. This setup allowed experimentation with cluster orchestration, networking, deployment automation, and operational monitoring without requiring full high-availability configurations.\n\nA key focus of this project was automation and platform behavior validation. The system includes an event-driven media processing pipeline that automatically handles video uploads, triggers serverless processing workflows, and manages metadata updates. All infrastructure components are provisioned using Infrastructure as Code, enabling repeatable environment setup and teardown.\n\nThis project demonstrates practical hands-on experience with container orchestration, CI/CD automation, cloud infrastructure provisioning, observability integration, and distributed system deployment within a controlled testing environment.",
    tech: ["AWS", "Kubernetes", "Terraform", "React", "NestJS", "Node.js", "Prisma", "Docker", "Jenkins", "ArgoCD", "PostgreSQL", "Redis", "DynamoDB", "Prometheus", "Grafana", "CloudWatch"],
    responsibilities: [
      "Domain-Driven Microservices Architecture — Designed multiple independent services grouped by functional domains such as authentication, content management, analytics, and communication to simulate real distributed application structures.",
      "API Gateway & Service Communication Design — Implemented centralized routing and structured inter-service communication patterns to manage request flow across containerized components.",
      "Event-Driven Video Processing Pipeline — Built an automated workflow where file uploads trigger serverless processing tasks, media transformation, and metadata updates.",
      "Single-AZ Kubernetes Deployment Simulation — Configured a container orchestration environment within a single Availability Zone to test deployment workflows, namespace isolation, and resource governance.",
      "Infrastructure as Code Automation — Provisioned networking, compute, storage, and IAM configurations using modular Infrastructure as Code practices to ensure reproducible environments.",
      "Kubernetes Namespace Isolation Strategy — Organized services across multiple namespaces with resource quotas, network policies, and controlled workload separation.",
      "CI/CD Workflow Standardization — Developed reusable automation pipelines to handle build validation, containerization, and deployment preparation across multiple services.",
      "GitOps-Based Deployment Management — Implemented declarative deployment workflows to automatically synchronize application states with source control configurations.",
      "Containerized Data Platform Simulation — Configured relational and caching databases as stateful workloads with persistent storage to test service connectivity and data durability.",
      "Monitoring & Observability Setup — Integrated metrics, logging, and alerting tools to monitor system health and validate operational visibility.",
      "Security & Access Policy Implementation — Applied role-based access controls, secret management practices, and secure service communication configurations.",
      "Backup & Data Lifecycle Testing — Implemented automated backup workflows and storage lifecycle policies to simulate data protection strategies."
    ],
    diagrams: [
      { title: "AWS Architecture (1-AZ)", imagePath: "/Projects/Project 1 testing/Diagrams/aws-architecture-1az-testing.png" },
      { title: "EKS Cluster Architecture", imagePath: "/Projects/Project 1 testing/Diagrams/eks_cluster_architecture_1768754325534.jpg" },
      { title: "CI/CD Pipeline", imagePath: "/Projects/Project 1 testing/Diagrams/CICD_Pipeline_Diagram.png" },
      { title: "VPC Network Architecture", imagePath: "/Projects/Project 1 testing/Diagrams/vpc_network_architecture_1768754353596.jpg" },
      { title: "Lambda S3 Pipeline", imagePath: "/Projects/Project 1 testing/Diagrams/lambda_s3_pipeline_1768754388099.jpg" },
      { title: "Monitoring Architecture", imagePath: "/Projects/Project 1 testing/Diagrams/monitoring_architecture_1768754417338.jpg" },
      { title: "EKS Platform Blueprint", imagePath: "/Projects/Project 1 testing/Diagrams/eks-platform-engineering-blueprint.png" },
      { title: "Observability & Monitoring", imagePath: "/Projects/Project 1 testing/Diagrams/Observability_Monitoring_Diagram.png" },
      { title: "CI/CD Pipeline Architecture", imagePath: "/Projects/Project 1 testing/Diagrams/cicd_pipeline_architecture_1768754447584.jpg" }
    ],
    icon: <Server className="w-6 h-6" />
  },
  {
    id: "learnsphere-production",
    number: "02",
    role: "LEARNSPHERE",
    title: "Learning Hub Platform",
    subtitle: "Learning Hub Platform",
    proves: "Production-Grade Architecture",
    description: "LearnSphere is a large-scale cloud-based learning platform designed to simulate how modern distributed applications operate in real environments. The system is built using a microservices architecture where each service is independently deployed and managed, allowing the platform to support complex features such as course management, user authentication, video streaming, analytics, and real-time communication.\n\nA major focus of this project was automation and operational design. The platform includes a serverless media pipeline that automatically processes uploaded videos into multiple streaming formats. The infrastructure is fully provisioned using Infrastructure as Code, enabling reproducible deployments and consistent environments.\n\nThis project demonstrates hands-on experience with container orchestration, CI/CD automation, cloud infrastructure design, observability practices, and distributed system management.",
    tech: ["AWS", "Kubernetes", "Terraform", "React", "NestJS", "Node.js", "Prisma", "Docker", "Jenkins", "ArgoCD", "PostgreSQL", "Redis", "DynamoDB", "Prometheus", "Grafana", "CloudWatch"],
    responsibilities: [
      "Domain-Driven Microservices Architecture — Designed dozens of independent services organized by functional domains such as authentication, learning content, payments, communication, and analytics to ensure modularity and maintainability.",
      "API Gateway & Service Communication Design — Implemented centralized API routing and structured service-to-service communication patterns to handle request flow efficiently across distributed components.",
      "Serverless Video Processing Pipeline — Built a fully automated pipeline that triggers cloud functions upon file upload, processes media using FFmpeg, generates thumbnails, and updates metadata without manual intervention.",
      "Adaptive Video Streaming System — Configured storage workflows to convert media into streaming formats suitable for multiple device types and bandwidth conditions.",
      "Infrastructure as Code Automation — Provisioned entire cloud environments using Terraform modules, including networking, container clusters, storage services, and IAM configurations.",
      "Kubernetes Deployment Architecture — Deployed services across multiple namespaces with resource quotas, network policies, and isolation strategies to maintain stability and control resource usage.",
      "CI/CD Standardization with Shared Libraries — Created reusable CI workflows to automate building, testing, containerization, and deployment across multiple services.",
      "GitOps Deployment Workflow — Implemented continuous deployment using declarative configuration management, ensuring automated synchronization between source control and runtime environments.",
      "Containerized Data Platform — Configured stateful workloads including relational databases, document stores, and caching systems with persistent storage and backup strategies.",
      "Monitoring & Observability Integration — Established centralized dashboards for metrics, logs, and system health to enable proactive troubleshooting and operational visibility.",
      "Security & Access Control Design — Applied identity-based access policies, secure secret management practices, and role-based permissions across infrastructure components.",
      "Automated Backup & Data Protection Strategy — Implemented scheduled backups and storage lifecycle policies to ensure data durability and recovery readiness."
    ],
    diagrams: [
      { title: "AWS Architecture (3-AZ Production)", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/aws-architecture-3az-production.png" },
      { title: "EKS Cluster Architecture", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/eks_cluster_architecture_1768754325534.jpg" },
      { title: "CI/CD Pipeline", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/CICD_Pipeline_Diagram.png" },
      { title: "Video Processing Pipeline", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/learning_hub_video_pipeline.png" },
      { title: "VPC Network Architecture", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/vpc_network_architecture_1768754353596.jpg" },
      { title: "Lambda S3 Pipeline", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/lambda_s3_pipeline_1768754388099.jpg" },
      { title: "Monitoring Architecture", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/monitoring_architecture_1768754417338.jpg" },
      { title: "EKS Platform Blueprint", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/eks-platform-engineering-blueprint.png" },
      { title: "Observability & Monitoring", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/Observability_Monitoring_Diagram.png" },
      { title: "CI/CD Pipeline Architecture", imagePath: "/Projects/Projetc 2 Production Style/Diagrams/cicd_pipeline_architecture_1768754447584.jpg" }
    ],
    icon: <Server className="w-6 h-6" />
  },
  {
    id: "codementor-ai",
    number: "03",
    role: "CODEMENTOR AI PLATFORM",
    title: "AI Infrastructure",
    subtitle: "LLM Deployment Platform",
    proves: "Cost-Optimized AI Workloads",
    description: "CodeMentor AI is a cloud-based AI infrastructure platform designed to provide students with an interactive environment for AI-assisted coding and experimentation. The system focuses on deploying and managing AI workloads efficiently while maintaining cost optimization and operational reliability.\n\nThe platform uses Kubernetes to isolate frontend and AI processing workloads into separate compute environments. It also integrates monitoring systems, security controls, and automation scripts to streamline deployment and operations.\n\nThis project demonstrates practical implementation of cloud infrastructure design, workload isolation strategies, resource optimization techniques, and automation-driven deployment workflows.",
    tech: ["AWS", "Kubernetes", "Terraform", "Ollama", "Helm", "Bash", "CloudWatch", "Grafana", "IAM"],
    responsibilities: [
      "Dual Node Group Infrastructure Design — Separated AI processing workloads and application services into distinct compute environments to improve performance and resource efficiency.",
      "Cost-Optimized Cloud Architecture — Designed infrastructure using optimized resource allocation, network configuration, and compute scaling strategies to reduce operational costs.",
      "AI Runtime Deployment Strategy — Configured containerized AI environments capable of running locally hosted models for secure and controlled execution.",
      "Automated Infrastructure Provisioning — Built automation scripts to deploy clusters, configure networking, and initialize runtime environments without manual setup.",
      "Secure Network Architecture — Implemented subnet isolation, security groups, and access controls to protect internal services from unauthorized access.",
      "Kubernetes Workload Isolation — Used namespace segmentation and resource limits to maintain stability between AI workloads and frontend services.",
      "Monitoring & Resource Visibility — Integrated monitoring dashboards to track CPU, memory, and workload performance for proactive system management.",
      "Automated Deployment Workflow — Designed scripts to automate application deployment, configuration updates, and lifecycle operations.",
      "Logging & Operational Insights — Configured centralized logging systems to capture runtime activity and support debugging processes.",
      "Scalable AI Processing Environment — Designed infrastructure capable of scaling compute resources based on workload demand without impacting application availability."
    ],
    diagrams: [
      { title: "AWS Architecture", imagePath: "/Projects/Code Mentor Ai-LLM Deploment-Porject 3/Diagrams/aws-architecture-diagram.png" }
    ],
    icon: <Sparkles className="w-6 h-6" />
  }
];

export const Work = () => {
  const [activeTab, setActiveTab] = useState(projects[0].id);

  const activeProject = projects.find(p => p.id === activeTab) || projects[0];

  return (
    <section id="work" className="space-y-24 px-6 lg:px-20 xl:px-32">
      <SectionHeader title="ENGINEERING WORK" subtitle="Featured Projects" number="3" icon={<Server className="w-7 h-7" />} description="Projects & Hands-On Implementations" />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 min-h-[600px]">
        {/* Navigation Sidebar - NARROWER */}
        <div className="lg:col-span-3 space-y-2">
          {projects.map((project) => (
            <button
              key={project.id}
              onClick={() => setActiveTab(project.id)}
              className={cn(
                "w-full text-left p-3 border transition-all duration-300 group relative overflow-hidden",
                activeTab === project.id
                  ? "bg-primary border-primary text-primary-foreground"
                  : "bg-muted/30 border-border hover:border-primary/50"
              )}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={cn(
                  "font-mono text-[8px] font-bold tracking-widest uppercase",
                  activeTab === project.id ? "text-primary-foreground/70" : "text-primary"
                )}>
                  PROJECT {project.number}
                </span>
                <div className={cn(
                  "transition-transform duration-300",
                  activeTab === project.id ? "scale-110" : "opacity-40 group-hover:opacity-100"
                )}>
                  <div className="w-4 h-4">{project.icon}</div>
                </div>
              </div>
              <h3 className="text-sm font-black font-display uppercase italic leading-tight">
                {project.role}
              </h3>
              <p className={cn(
                "text-[8px] font-mono uppercase tracking-tighter mt-0.5 leading-tight",
                activeTab === project.id ? "text-primary-foreground/60" : "text-muted-foreground"
              )}>
                {project.title}
              </p>

              {activeTab === project.id && (
                <div className="absolute right-0 top-0 bottom-0 w-1 bg-accent" />
              )}
            </button>
          ))}
        </div>

        {/* Content Area - WIDER */}
        <div className="lg:col-span-9 bg-muted/20 border border-border relative flex flex-col card-elevated-lg rounded-modern-lg">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary/20" />

          <div className="p-8 lg:p-12 space-y-8 flex-grow">
            {/* Project Header - Compact */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <TerminalIcon className="w-3 h-3 text-primary" />
                <span className="font-mono text-[9px] font-bold uppercase tracking-[0.3em] text-primary">
                  Engineering_Report // {activeProject.id.toUpperCase()}
                </span>
              </div>

              <div className="border-b border-border pb-3">
                <h2 className="text-base lg:text-lg font-black font-display uppercase italic leading-none">
                  {activeProject.subtitle}
                </h2>
                <p className="text-primary font-mono text-[10px] font-bold tracking-widest uppercase mt-1">
                  FOCUS: {activeProject.proves}
                </p>
              </div>
            </div>

            {/* Description & Details */}
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                    <Info className="w-3 h-3" /> PROJECT DESCRIPTION
                  </h4>
                  <div className="text-sm leading-relaxed text-foreground/80 font-medium space-y-3">
                    {activeProject.description.split('\n\n').map((para, i) => (
                      <p key={i}>{para}</p>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground">TECH STACK</h4>
                  <div className="flex flex-wrap gap-2">
                    {activeProject.tech.map((t) => (
                      <span key={t} className="px-2 py-1 bg-muted border border-border text-[9px] font-mono font-bold uppercase">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground">KEY CONTRIBUTIONS</h4>
                <ul className="space-y-4">
                  {activeProject.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] font-mono font-medium text-foreground/70 uppercase tracking-tighter hover:text-foreground transition-colors">
                      {React.createElement(getResponsibilityIcon(r), { className: "w-4 h-4 mt-0.5 text-primary/70 flex-shrink-0" })}
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Architecture Diagrams Section - Styled Box */}
            <div className="pt-8 border-t border-border">
              <div className="bg-muted/30 border border-border p-6 rounded space-y-4">
                <div className="space-y-1">
                  <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-muted-foreground">
                    ARCHITECTURE DIAGRAMS
                  </h4>
                  <p className="text-[9px] font-mono text-muted-foreground/60 uppercase">
                    System design and deployment workflow visuals
                  </p>
                </div>
                {activeProject.diagrams && activeProject.diagrams.length > 0 ? (
                  <DiagramViewer diagrams={activeProject.diagrams} projectTitle={activeProject.title} />
                ) : (
                  <div className="flex items-center justify-center p-8 bg-muted/20 border border-border rounded">
                    <p className="text-[10px] font-mono text-muted-foreground/50 uppercase">
                      Diagrams coming soon
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Visual Indicator Layer */}
          <div className="p-8 border-t border-border bg-muted/10">
            <PipelineVisual status={activeTab === "learnsphere-production" ? "running" : "success"} />
          </div>
        </div>
      </div>
    </section>
  );
};

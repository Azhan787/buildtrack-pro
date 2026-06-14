'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Building2, BarChart3, Shield, Zap, Users, Brain, 
  FileText, Package, Clock, TrendingUp, ChevronRight,
  Check, Star, ArrowRight, Menu, X, Moon, Sun,
  Layers, Target, PieChart, CalendarDays, Sparkles,
  HardHat, Ruler, Truck, DollarSign
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { staggerContainerVariants, staggerItemVariants, fadeUpVariants } from '@/lib/motion';

// ===== NAVBAR =====
function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { theme, setTheme } = useTheme();

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center shadow-glow group-hover:shadow-glow-lg transition-shadow">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Build<span className="text-gradient">Track</span> Pro
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
            >
              <Sun className="h-4 w-4 hidden dark:block" />
              <Moon className="h-4 w-4 block dark:hidden" />
            </button>
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign In</Button>
            </Link>
            <Link href="/register">
              <Button variant="brand" size="sm" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Start Free Trial
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-surface-hover"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="lg:hidden bg-background/95 backdrop-blur-xl border-b"
        >
          <div className="px-4 py-4 space-y-3">
            {['Features', 'Pricing', 'Testimonials', 'FAQ'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="block py-2 text-sm font-medium text-muted-foreground"
                onClick={() => setMobileOpen(false)}
              >
                {item}
              </a>
            ))}
            <div className="pt-3 border-t space-y-2">
              <Link href="/login"><Button variant="outline" className="w-full">Sign In</Button></Link>
              <Link href="/register"><Button variant="brand" className="w-full">Start Free Trial</Button></Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}

// ===== HERO SECTION =====
function HeroSection() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-950/50 via-background to-background dark:from-brand-950/30" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute top-20 right-1/4 w-80 h-80 bg-accent-500/10 rounded-full blur-3xl animate-pulse-slow delay-1000" />
        <div className="absolute inset-0 bg-grid opacity-[0.02] dark:opacity-[0.05]" />
      </div>

      <motion.div style={{ y, opacity }} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainerVariants}
          className="space-y-8"
        >
          {/* Badge */}
          <motion.div variants={staggerItemVariants}>
            <Badge variant="brand" className="px-4 py-1.5 text-sm gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              Now with AI-Powered Insights
              <ChevronRight className="h-3.5 w-3.5" />
            </Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerItemVariants}
            className="text-display-lg sm:text-display-xl lg:text-display-2xl max-w-5xl mx-auto"
          >
            Build Smarter with{' '}
            <span className="text-gradient">AI-Powered</span>{' '}
            Construction Management
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={staggerItemVariants}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Track projects, manage materials, control budgets, and leverage intelligent automation.
            The platform trusted by 2,000+ construction companies worldwide.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div variants={staggerItemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button variant="brand" size="xl" rightIcon={<ArrowRight className="h-5 w-5" />}>
                Start Free Trial
              </Button>
            </Link>
            <Button variant="outline" size="xl" leftIcon={<svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21" /></svg>}>
              Watch Demo
            </Button>
          </motion.div>

          {/* Social Proof */}
          <motion.div variants={staggerItemVariants} className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
              ))}
              <span className="ml-1.5 font-medium">4.9/5</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <span>2,000+ Companies</span>
            <div className="h-4 w-px bg-border" />
            <span>50K+ Projects Managed</span>
          </motion.div>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="mt-16 relative max-w-6xl mx-auto"
        >
          <div className="relative rounded-xl border border-border/50 bg-card shadow-elevated overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 pointer-events-none" />
            {/* Mock Dashboard */}
            <div className="p-6 space-y-4">
              {/* Mock Top Bar */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-brand-500/20" />
                  <div className="h-4 w-32 rounded bg-muted shimmer" />
                </div>
                <div className="flex gap-2">
                  <div className="h-8 w-20 rounded-lg bg-muted shimmer" />
                  <div className="h-8 w-8 rounded-lg bg-muted shimmer" />
                </div>
              </div>
              {/* Mock Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Revenue', value: '$2.4M', change: '+12.5%', color: 'from-brand-500 to-brand-600' },
                  { label: 'Active Projects', value: '24', change: '+3', color: 'from-success-500 to-success-600' },
                  { label: 'Materials', value: '1,847', change: '-2.1%', color: 'from-accent-500 to-accent-600' },
                  { label: 'Team Members', value: '156', change: '+8', color: 'from-info-500 to-info-600' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                    className="rounded-lg border bg-card p-4"
                  >
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold mt-1">{stat.value}</p>
                    <p className="text-xs text-success-500 mt-1">{stat.change}</p>
                  </motion.div>
                ))}
              </div>
              {/* Mock Chart Area */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 rounded-lg border bg-card p-4 h-48">
                  <div className="h-3 w-24 rounded bg-muted mb-4" />
                  <div className="flex items-end gap-2 h-32">
                    {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ height: 0 }}
                        animate={{ height: `${h}%` }}
                        transition={{ delay: 1.2 + i * 0.05, duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                        className="flex-1 rounded-t bg-gradient-to-t from-brand-500 to-brand-400 opacity-80"
                      />
                    ))}
                  </div>
                </div>
                <div className="rounded-lg border bg-card p-4 h-48">
                  <div className="h-3 w-20 rounded bg-muted mb-4" />
                  <div className="flex items-center justify-center h-32">
                    <motion.div
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 1.4, duration: 0.8, type: 'spring' }}
                      className="h-28 w-28 rounded-full border-8 border-brand-500 border-t-muted"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Glow effect behind dashboard */}
          <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-3/4 h-20 bg-brand-500/20 blur-3xl" />
        </motion.div>
      </motion.div>
    </section>
  );
}

// ===== TRUSTED BY =====
function TrustedBySection() {
  const companies = [
    'Turner Construction', 'Bechtel', 'Skanska', 'AECOM',
    'Fluor Corp', 'Kiewit', 'PCL Construction', 'Hensel Phelps'
  ];

  return (
    <section className="py-16 border-y border-border/50 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-wider">
          Trusted by industry leaders worldwide
        </p>
        <div className="flex items-center justify-center flex-wrap gap-x-12 gap-y-6">
          {companies.map((company, i) => (
            <motion.div
              key={company}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-lg font-semibold text-muted-foreground/40 hover:text-muted-foreground/80 transition-colors cursor-default"
            >
              {company}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ===== FEATURES GRID =====
function FeaturesSection() {
  const features = [
    {
      icon: Target,
      title: 'Project Tracking',
      description: 'Kanban boards, Gantt charts, timelines, and milestones. Track every phase of your construction project.',
      color: 'from-brand-500 to-brand-600',
    },
    {
      icon: Package,
      title: 'Material Management',
      description: 'Real-time inventory tracking, supplier management, and automated low-stock alerts.',
      color: 'from-accent-500 to-accent-600',
    },
    {
      icon: DollarSign,
      title: 'Budget & Expenses',
      description: 'Track budgets, approve expenses, and monitor burn rates with intelligent forecasting.',
      color: 'from-success-500 to-success-600',
    },
    {
      icon: Users,
      title: 'Team Management',
      description: 'Attendance tracking, payroll management, role-based access, and team collaboration.',
      color: 'from-info-500 to-info-600',
    },
    {
      icon: Brain,
      title: 'AI Copilot',
      description: 'AI-powered cost estimation, risk detection, material forecasting, and automated reports.',
      color: 'from-purple-500 to-purple-600',
    },
    {
      icon: Shield,
      title: 'Client Portal',
      description: 'Branded client portal for progress updates, document sharing, and milestone tracking.',
      color: 'from-pink-500 to-pink-600',
    },
  ];

  return (
    <section id="features" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={staggerItemVariants}>
            <Badge variant="brand" className="mb-4">Features</Badge>
          </motion.div>
          <motion.h2 variants={staggerItemVariants} className="text-display-sm sm:text-display-md mb-4">
            Everything you need to <span className="text-gradient">build better</span>
          </motion.h2>
          <motion.p variants={staggerItemVariants} className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete toolkit designed specifically for construction companies of all sizes.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItemVariants}>
              <Card interactive className="h-full group p-6">
                <CardContent className="p-0 space-y-4">
                  <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ===== AI COPILOT SHOWCASE =====
function AICopilotSection() {
  const aiMessages = [
    { role: 'user', content: 'What\'s the projected cost overrun for the Highway 7 project?' },
    { role: 'ai', content: 'Based on current spending trends and material price fluctuations, Highway 7 is projected to exceed budget by 8.3% ($124,500). Key drivers:\n\n• Steel prices up 12% since project start\n• 3-day weather delay in Phase 2\n• Labor overtime in foundation work\n\nRecommendation: Renegotiate steel contract with Supplier B who offers 6% lower rates.' },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-brand-950/5 to-purple-950/5 dark:from-brand-950/20 dark:to-purple-950/20" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainerVariants}
          >
            <motion.div variants={staggerItemVariants}>
              <Badge variant="brand" className="mb-4 gap-2">
                <Sparkles className="h-3.5 w-3.5" /> AI Copilot
              </Badge>
            </motion.div>
            <motion.h2 variants={staggerItemVariants} className="text-display-sm sm:text-display-md mb-4">
              Meet <span className="text-gradient">BuildTrack AI</span>
            </motion.h2>
            <motion.p variants={staggerItemVariants} className="text-lg text-muted-foreground mb-8">
              Your AI-powered construction assistant. Get instant cost estimates, risk alerts, 
              and actionable insights powered by your project data.
            </motion.p>
            <motion.div variants={staggerItemVariants} className="space-y-4">
              {['Cost Estimation & Forecasting', 'Risk Detection & Alerts', 'Material Optimization', 'Automated Reports'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-brand-500/10 flex items-center justify-center">
                    <Check className="h-3.5 w-3.5 text-brand-500" />
                  </div>
                  <span className="text-sm font-medium">{item}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* AI Chat Preview */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="rounded-2xl border bg-card shadow-elevated overflow-hidden">
              <div className="p-4 border-b bg-surface/50 flex items-center gap-3">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-purple-600 flex items-center justify-center">
                  <Brain className="h-4 w-4 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold">BuildTrack AI</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-success-500" /> Online
                  </p>
                </div>
              </div>
              <div className="p-4 space-y-4 min-h-[300px]">
                {aiMessages.map((msg, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.3 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      msg.role === 'user'
                        ? 'bg-brand-600 text-white rounded-br-md'
                        : 'bg-surface rounded-bl-md border'
                    }`}>
                      <p className="whitespace-pre-line">{msg.content}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <div className="flex-1 h-10 rounded-lg bg-surface border px-3 flex items-center text-sm text-muted-foreground">
                    Ask BuildTrack AI anything...
                  </div>
                  <Button size="icon" variant="brand">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ===== PRICING SECTION =====
function PricingSection() {
  const [annual, setAnnual] = React.useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for small construction firms',
      price: annual ? 24 : 29,
      features: ['Up to 10 team members', '10 active projects', 'Material tracking', 'Expense management', 'Basic reports', 'Email support'],
      cta: 'Start Free Trial',
      popular: false,
    },
    {
      name: 'Professional',
      description: 'For growing construction companies',
      price: annual ? 66 : 79,
      features: ['Up to 50 team members', 'Unlimited projects', 'AI Copilot', 'Advanced analytics', 'Gantt charts', 'Client portal', 'Custom roles', 'API access', 'Priority support'],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Enterprise',
      description: 'For large-scale operations',
      price: null,
      features: ['Unlimited team members', 'Unlimited everything', 'SSO/SAML', 'Dedicated support', 'Custom integrations', 'SLA guarantee', 'On-premise option', 'Custom training'],
      cta: 'Contact Sales',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={staggerItemVariants}>
            <Badge variant="brand" className="mb-4">Pricing</Badge>
          </motion.div>
          <motion.h2 variants={staggerItemVariants} className="text-display-sm sm:text-display-md mb-4">
            Simple, transparent pricing
          </motion.h2>
          <motion.p variants={staggerItemVariants} className="text-lg text-muted-foreground mb-8">
            Start free, upgrade when you need to. No hidden fees.
          </motion.p>
          {/* Toggle */}
          <motion.div variants={staggerItemVariants} className="flex items-center justify-center gap-3">
            <span className={`text-sm font-medium ${!annual ? 'text-foreground' : 'text-muted-foreground'}`}>Monthly</span>
            <button
              onClick={() => setAnnual(!annual)}
              className={`relative h-7 w-12 rounded-full transition-colors ${annual ? 'bg-brand-600' : 'bg-muted'}`}
            >
              <motion.div
                layout
                className="absolute top-0.5 h-6 w-6 rounded-full bg-white shadow-sm"
                style={{ left: annual ? '1.375rem' : '0.125rem' }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              />
            </button>
            <span className={`text-sm font-medium ${annual ? 'text-foreground' : 'text-muted-foreground'}`}>
              Annual <Badge variant="success" className="ml-1">Save 17%</Badge>
            </span>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto"
        >
          {plans.map((plan) => (
            <motion.div key={plan.name} variants={staggerItemVariants}>
              <Card className={`h-full relative ${plan.popular ? 'border-brand-500 shadow-glow scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="brand">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-6 space-y-6">
                  <div>
                    <h3 className="text-xl font-semibold">{plan.name}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{plan.description}</p>
                  </div>
                  <div>
                    {plan.price !== null ? (
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold">${plan.price}</span>
                        <span className="text-muted-foreground">/mo</span>
                      </div>
                    ) : (
                      <span className="text-4xl font-bold">Custom</span>
                    )}
                  </div>
                  <Button
                    variant={plan.popular ? 'brand' : 'outline'}
                    className="w-full"
                  >
                    {plan.cta}
                  </Button>
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm">
                        <Check className="h-4 w-4 text-brand-500 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ===== TESTIMONIALS =====
function TestimonialsSection() {
  const testimonials = [
    {
      name: 'James Rodriguez',
      role: 'CEO, Rodriguez Construction',
      content: 'BuildTrack Pro transformed how we manage our $50M portfolio. The AI insights alone saved us $200K in the first quarter.',
      rating: 5,
    },
    {
      name: 'Sarah Chen',
      role: 'Project Director, Pacific Builders',
      content: 'The client portal feature has dramatically improved our client relationships. They love the real-time visibility into their projects.',
      rating: 5,
    },
    {
      name: 'Michael Thompson',
      role: 'Operations Manager, Summit Corp',
      content: 'We went from spreadsheets to BuildTrack Pro and reduced project delays by 40%. The material tracking is a game-changer.',
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-surface/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={staggerItemVariants}>
            <Badge variant="brand" className="mb-4">Testimonials</Badge>
          </motion.div>
          <motion.h2 variants={staggerItemVariants} className="text-display-sm sm:text-display-md mb-4">
            Loved by construction teams
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainerVariants}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={staggerItemVariants}>
              <Card className="h-full p-6">
                <CardContent className="p-0 space-y-4">
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-accent-400 text-accent-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-relaxed text-muted-foreground">"{t.content}"</p>
                  <div className="flex items-center gap-3 pt-2">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-semibold text-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ===== FAQ SECTION =====
function FAQSection() {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);
  const faqs = [
    { q: 'How does the free trial work?', a: 'Start with a 14-day free trial of the Professional plan. No credit card required. You get full access to all features including AI Copilot.' },
    { q: 'Can I switch plans later?', a: 'Absolutely. Upgrade or downgrade anytime. Changes take effect at the next billing cycle. We prorate any differences.' },
    { q: 'Is my data secure?', a: 'We use bank-level encryption (AES-256), SOC 2 Type II compliance, and regular security audits. Your data is isolated per organization.' },
    { q: 'Do you offer onboarding support?', a: 'Yes! All plans include email support and documentation. Professional and Enterprise plans get dedicated onboarding, training, and priority support.' },
    { q: 'Can I integrate with other tools?', a: 'Professional and Enterprise plans include API access and integrations with popular tools like QuickBooks, Procore, and Autodesk.' },
  ];

  return (
    <section id="faq" className="py-24">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainerVariants}
          className="text-center mb-16"
        >
          <motion.div variants={staggerItemVariants}>
            <Badge variant="brand" className="mb-4">FAQ</Badge>
          </motion.div>
          <motion.h2 variants={staggerItemVariants} className="text-display-sm sm:text-display-md">
            Frequently asked questions
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainerVariants}
          className="space-y-3"
        >
          {faqs.map((faq, i) => (
            <motion.div key={i} variants={staggerItemVariants}>
              <div
                className="rounded-xl border bg-card overflow-hidden cursor-pointer"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <div className="flex items-center justify-between p-4">
                  <span className="text-sm font-medium">{faq.q}</span>
                  <motion.div
                    animate={{ rotate: openIndex === i ? 45 : 0 }}
                    className="text-muted-foreground"
                  >
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="8" y1="3" x2="8" y2="13" />
                      <line x1="3" y1="8" x2="13" y2="8" />
                    </svg>
                  </motion.div>
                </div>
                <motion.div
                  initial={false}
                  animate={{ height: openIndex === i ? 'auto' : 0, opacity: openIndex === i ? 1 : 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ===== CTA SECTION =====
function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-brand-600 to-brand-900" />
      <div className="absolute inset-0 bg-grid opacity-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainerVariants}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
      >
        <motion.h2 variants={staggerItemVariants} className="text-display-sm sm:text-display-md text-white mb-4">
          Ready to build smarter?
        </motion.h2>
        <motion.p variants={staggerItemVariants} className="text-lg text-brand-100 mb-8 max-w-2xl mx-auto">
          Join 2,000+ construction companies already using BuildTrack Pro to deliver projects on time and under budget.
        </motion.p>
        <motion.div variants={staggerItemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/register">
            <Button size="xl" className="bg-white text-brand-700 hover:bg-brand-50" rightIcon={<ArrowRight className="h-5 w-5" />}>
              Start Free Trial
            </Button>
          </Link>
          <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10">
            Schedule Demo
          </Button>
        </motion.div>
        <motion.p variants={staggerItemVariants} className="text-sm text-brand-200 mt-4">
          No credit card required · 14-day free trial · Cancel anytime
        </motion.p>
      </motion.div>
    </section>
  );
}

// ===== FOOTER =====
function Footer() {
  return (
    <footer className="py-16 border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
                <Building2 className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">BuildTrack Pro</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The most powerful construction management platform for modern builders.
            </p>
          </div>
          {/* Links */}
          {[
            { title: 'Product', links: ['Features', 'Pricing', 'Integrations', 'Changelog', 'Roadmap'] },
            { title: 'Company', links: ['About', 'Blog', 'Careers', 'Press', 'Partners'] },
            { title: 'Resources', links: ['Documentation', 'API Reference', 'Help Center', 'Community', 'Webinars'] },
            { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Compliance', 'GDPR'] },
          ].map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-sm mb-4">{section.title}</h4>
              <ul className="space-y-2.5">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{link}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">© 2024 BuildTrack Pro. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {['Twitter', 'LinkedIn', 'GitHub'].map((social) => (
              <a key={social} href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">{social}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ===== MAIN PAGE =====
export default function LandingPage() {
  return (
    <main className="relative">
      <Navbar />
      <HeroSection />
      <TrustedBySection />
      <FeaturesSection />
      <AICopilotSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <Footer />
    </main>
  );
}

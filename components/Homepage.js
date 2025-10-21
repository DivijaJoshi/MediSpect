import { useState } from 'react';
import Login from './Login';
import Signup from './Signup';

export default function Homepage() {
  const [activeForm, setActiveForm] = useState('login');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary flex items-center justify-center">
              <svg className="h-5 w-5 text-primary-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <span className="text-xl font-bold">MedTest Pro</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 border border-green-200">
            <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-green-700 text-sm font-medium">FDA Compliant</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 lg:py-28">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Column */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                  <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <span className="text-primary text-sm font-medium">Next-Generation Healthcare Testing</span>
                </div>
                
                <h1 className="text-5xl lg:text-6xl font-bold tracking-tight">
                  Medical Device Testing
                  <span className="block text-primary mt-2">Made Simple</span>
                </h1>
                
                <p className="text-xl text-muted-foreground max-w-lg leading-relaxed">
                  Streamline compliance testing with AI-powered automation, real-time monitoring, and enterprise-grade security.
                </p>
              </div>
              
              {/* Feature Cards */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: "🛡️", title: "FDA Compliant", desc: "Secure platform", gradient: "from-emerald-500 to-teal-500" },
                  { icon: "⚡", title: "AI Powered", desc: "Smart automation", gradient: "from-blue-500 to-cyan-500" },
                  { icon: "📊", title: "Real-time", desc: "Live monitoring", gradient: "from-purple-500 to-pink-500" },
                  { icon: "🔒", title: "Secure", desc: "Enterprise grade", gradient: "from-orange-500 to-red-500" }
                ].map((item, index) => (
                  <div key={index} className="group relative overflow-hidden rounded-xl border bg-card p-6 hover:shadow-lg transition-all duration-300">
                    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-5 transition-opacity`} />
                    <div className="relative">
                      <div className="text-2xl mb-3">{item.icon}</div>
                      <div className="font-semibold mb-1">{item.title}</div>
                      <div className="text-sm text-muted-foreground">{item.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center gap-8 pt-4">
                {[
                  { name: "ISO 13485", color: "bg-emerald-500" },
                  { name: "HIPAA", color: "bg-blue-500" },
                  { name: "SOC 2", color: "bg-purple-500" }
                ].map((badge, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${badge.color} shadow-sm`} />
                    <span className="text-sm font-medium">{badge.name}</span>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Right Column - Auth Form */}
            <div className="w-full max-w-md mx-auto lg:mx-0 lg:ml-auto">
              <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-primary/10 rounded-2xl blur opacity-75" />
                <div className="relative rounded-2xl border bg-card shadow-2xl">
                  {/* Header */}
                  <div className="p-8 pb-6">
                    <div className="text-center space-y-3">
                      <h2 className="text-2xl font-bold">Get Started</h2>
                      <p className="text-muted-foreground">Access your healthcare testing platform</p>
                    </div>
                  </div>
                  
                  {/* Tabs */}
                  <div className="flex mx-6 mb-6 p-1 bg-muted rounded-lg">
                    <button
                      onClick={() => setActiveForm('login')}
                      className={`flex-1 py-2.5 px-4 text-sm font-medium rounded-md transition-all duration-200 ${
                        activeForm === 'login'
                          ? 'bg-background text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      onClick={() => setActiveForm('signup')}
                      className={`flex-1 py-2.5 px-4 text-sm font-medium rounded-md transition-all duration-200 ${
                        activeForm === 'signup'
                          ? 'bg-background text-foreground shadow-sm'
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Sign Up
                    </button>
                  </div>
                  
                  {/* Form Content */}
                  <div className="px-8 pb-6">
                    {activeForm === 'login' ? <Login /> : <Signup />}
                  </div>
                  
                  {/* Footer */}
                  <div className="px-8 pb-8">
                    <div className="text-center space-y-4">
                      <div className="flex items-center gap-4 text-xs text-muted-foreground">
                        <div className="flex-1 h-px bg-border" />
                        <span className="font-medium">Secure & Compliant</span>
                        <div className="flex-1 h-px bg-border" />
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Section - Clean & Minimal */}
      <section className="py-24 bg-gradient-to-b from-slate-50/50 to-white">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight mb-4">
              Enterprise Healthcare Testing
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Built with industry-leading standards and cutting-edge technology for the most demanding healthcare environments.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-20">
            {[
              {
                title: "AI-Powered Testing",
                description: "Automated test generation with machine learning optimization",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                )
              },
              {
                title: "Real-time Analytics",
                description: "Live monitoring with predictive insights and compliance reporting",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                )
              },
              {
                title: "Regulatory Compliance",
                description: "Built-in FDA, ISO 13485, and HIPAA compliance with audit trails",
                icon: (
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              }
            ].map((feature, index) => (
              <div key={index} className="group">
                <div className="bg-white rounded-lg border p-6 h-full hover:shadow-lg transition-shadow duration-200">
                  <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors text-blue-600">
                    {feature.icon}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>


        </div>
      </section>
    </div>
  );
}
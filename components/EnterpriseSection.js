import { CheckCircle, Shield, BarChart3, Brain } from 'lucide-react'

export default function EnterpriseSection() {
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Testing",
      description: "Automated test generation with machine learning optimization"
    },
    {
      icon: BarChart3,
      title: "Real-time Analytics",
      description: "Live monitoring with predictive insights and compliance reporting"
    },
    {
      icon: Shield,
      title: "Regulatory Compliance",
      description: "Built-in FDA, ISO 13485, and HIPAA compliance with audit trails"
    }
  ]

  const compliance = [
    { standard: "FDA 21 CFR Part 11", status: "Compliant" },
    { standard: "ISO 13485:2016", status: "Certified" },
    { standard: "HIPAA Security", status: "Validated" },
    { standard: "IEC 62304", status: "Aligned" }
  ]

  const technologies = [
    "React", "Node.js", "MongoDB", "AWS", "Docker", "Kubernetes"
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-4">
            Enterprise Healthcare Testing
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Built with industry-leading standards and cutting-edge technology for the most demanding healthcare environments.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {features.map((feature, index) => (
            <div key={index} className="group">
              <div className="bg-white rounded-lg border border-slate-200 p-6 h-full hover:shadow-lg transition-shadow duration-200">
                <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                  <feature.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Compliance & Technology */}
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Regulatory Standards */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-6">
              Regulatory Standards
            </h3>
            <div className="space-y-3">
              {compliance.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-700 font-medium">{item.standard}</span>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-green-700 font-medium">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technology Stack */}
          <div>
            <h3 className="text-xl font-semibold text-slate-900 mb-6">
              Technology Stack
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {technologies.map((tech, index) => (
                <div key={index} className="bg-white rounded-lg border border-slate-200 p-3 text-center">
                  <span className="text-slate-700 font-medium text-sm">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
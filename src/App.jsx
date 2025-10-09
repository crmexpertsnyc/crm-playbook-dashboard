import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Target, 
  Award,
  BarChart3,
  PieChart,
  Calendar,
  Zap,
  BookOpen,
  Briefcase,
  TrendingDown,
  Globe,
  Mail,
  Linkedin,
  ShoppingCart,
  UserPlus,
  Settings,
  CheckCircle2,
  ArrowRight,
  Star,
  Trophy,
  Rocket,
  Brain,
  Network,
  Phone,
  MessageSquare,
  FileText,
  Layers
} from 'lucide-react'
import { 
  LineChart, 
  Line, 
  BarChart, 
  Bar, 
  PieChart as RePieChart, 
  Pie, 
  Cell,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  Area,
  AreaChart,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ComposedChart
} from 'recharts'
import { Button } from '@/components/ui/button.jsx'
import { Card } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import './App.css'

// Comprehensive data from the full playbook
const yearlyTargets = [
  { 
    year: 'Year 1 (2025-2026)', 
    quota: 300000, 
    saasPercent: 35, 
    servicesPercent: 65,
    commission: 50,
    ote: 335000,
    arr: 120000,
    clients: 30,
    retention: 75
  },
  { 
    year: 'Year 2 (2026-2027)', 
    quota: 700000, 
    saasPercent: 50, 
    servicesPercent: 50,
    commission: 25,
    ote: 275000,
    arr: 400000,
    clients: 60,
    retention: 85
  },
  { 
    year: 'Year 3 (2027-2028)', 
    quota: 1200000, 
    saasPercent: 70, 
    servicesPercent: 30,
    commission: 25,
    ote: 375000,
    arr: 900000,
    clients: 100,
    retention: 90
  }
]

const channelMix = [
  { channel: 'Billable Client', percent: 10, icon: Briefcase },
  { channel: 'Email Marketing', percent: 15, icon: Mail },
  { channel: 'LinkedIn', percent: 15, icon: Linkedin },
  { channel: 'Marketplaces', percent: 15, icon: ShoppingCart },
  { channel: 'Apollo.io', percent: 10, icon: Target },
  { channel: 'Zoho CRM', percent: 10, icon: Settings },
  { channel: 'Social Ads', percent: 15, icon: Globe },
  { channel: 'Referrals', percent: 10, icon: UserPlus }
]

const products = [
  {
    name: 'CRMCoPilot.AI',
    target: 'Sales Teams',
    pitch: 'Your AI that turns every rep into a top performer',
    lever: '3-year prepay discount',
    upsell: 'Bundle with EngageProCRM.AI',
    color: 'from-blue-500 to-blue-600'
  },
  {
    name: 'EngageProCRM.AI Standard',
    target: 'Startups',
    pitch: 'Simplify CRM workflows affordably',
    lever: 'Annual plan',
    upsell: 'Upgrade to Pro',
    color: 'from-indigo-500 to-indigo-600'
  },
  {
    name: 'EngageProCRM.AI Pro',
    target: 'SMBs',
    pitch: 'Scalable CRM with automation',
    lever: '3-year plan',
    upsell: 'Add CRMCoPilot.AI',
    color: 'from-purple-500 to-purple-600'
  },
  {
    name: 'EngageProCRM.AI Premium',
    target: 'Enterprises',
    pitch: 'Full automation + AI support',
    lever: 'Custom quote',
    upsell: 'Add implementation',
    color: 'from-pink-500 to-pink-600'
  }
]

const services = [
  { name: '12-Month Managed', duration: 'Annual retainer', value: '$2,000+/mo', description: 'CRM admin, automation, optimization' },
  { name: '6-Month Managed', duration: 'Mid-term retainer', value: '$2,500+/mo', description: 'CRM strategy + workflows' },
  { name: 'Month-to-Month', duration: 'Flexible', value: '$400-$1,200/mo', description: 'CRM support for SMBs' },
  { name: 'Done-for-You', duration: 'Project', value: '$2K-$10K', description: 'Automation & integration' },
  { name: 'CRM Audits', duration: 'One-time', value: '$1K-$2K', description: 'Assessment & recommendations' },
  { name: 'AI MCP Integration', duration: 'Project', value: '$3K-$15K', description: 'Advanced AI integration' }
]

const performanceTiers = [
  { tier: 'Bronze', range: '80-99%', reward: 'Standard commission', color: 'orange' },
  { tier: 'Silver', range: '100-119%', reward: '+5% commission bonus', color: 'slate' },
  { tier: 'Gold', range: '120-149%', reward: '+10% commission + $5K', color: 'yellow' },
  { tier: 'Platinum', range: '150%+', reward: '+15% commission + 2,000 EVUs', color: 'purple' }
]

const conferences = [
  { quarter: 'Q1', event: 'CRM & SaaS Expo', goal: '100 new leads', execution: 'Booth with live demos' },
  { quarter: 'Q2', event: 'Tech & AI Summit', goal: '75 demos booked', execution: 'Joint presentations' },
  { quarter: 'Q3', event: 'B2B Growth Conference', goal: '50 warm leads', execution: 'Networking & panels' },
  { quarter: 'Q4', event: 'Partner Summit', goal: '3 partnerships', execution: 'MCP integrations' }
]

const leadScoring = [
  { action: 'Attended webinar', points: 20 },
  { action: 'Opened 3+ emails', points: 15 },
  { action: 'Booked demo', points: 10 },
  { action: 'Downloaded asset', points: 5 },
  { action: 'Clicked ad', points: 10 }
]

const kpiMetrics = [
  { metric: 'Win Rate', target: '25-30%', description: 'Conversion efficiency' },
  { metric: 'Sales Cycle', target: '30-45 days', description: 'Velocity tracking' },
  { metric: 'Pipeline Coverage', target: '3x quota', description: 'Predictability' },
  { metric: 'Renewal Rate', target: '90%', description: 'ARR retention' },
  { metric: 'Upsell Rate', target: '20%', description: 'LTV optimization' },
  { metric: 'CAC', target: '<$50', description: 'Efficient acquisition' }
]

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#f43f5e', '#84cc16']

function App() {
  const [activeSection, setActiveSection] = useState('overview')
  const [selectedYear, setSelectedYear] = useState(0)

  const sections = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'compensation', label: 'Compensation', icon: DollarSign },
    { id: 'products', label: 'Products & Services', icon: Layers },
    { id: 'channels', label: 'Sales Channels', icon: Network },
    { id: 'performance', label: 'Performance', icon: Trophy },
    { id: 'strategy', label: 'Strategy', icon: Brain },
    { id: 'cadence', label: 'Cadence', icon: Calendar },
    { id: 'outreach', label: 'Outreach', icon: MessageSquare }
  ]

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value)
  }

  const currentYear = yearlyTargets[selectedYear]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                <Rocket className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  CRM Experts Online
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-400">Sales Playbook 2025-2028</p>
              </div>
            </motion.div>
            
            <div className="flex items-center gap-2">
              {yearlyTargets.map((year, idx) => (
                <Button
                  key={idx}
                  onClick={() => setSelectedYear(idx)}
                  variant={selectedYear === idx ? 'default' : 'outline'}
                  size="sm"
                  className="transition-all"
                >
                  Year {idx + 1}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm sticky top-[73px] z-40">
        <div className="container mx-auto px-6">
          <div className="flex gap-1 overflow-x-auto">
            {sections.map((section) => {
              const Icon = section.icon
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex items-center gap-2 px-4 py-3 font-medium transition-all relative whitespace-nowrap ${
                    activeSection === section.id
                      ? 'text-blue-600 dark:text-blue-400'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {section.label}
                  {activeSection === section.id && (
                    <motion.div
                      layoutId="activeSection"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 to-indigo-600"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <AnimatePresence mode="wait">
          {activeSection === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Card className="p-6 bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <Target className="w-6 h-6" />
                      </div>
                      <Badge className="bg-white/20 text-white border-0">Target</Badge>
                    </div>
                    <p className="text-sm opacity-90 mb-1">Annual Quota</p>
                    <p className="text-3xl font-bold mb-2">{formatCurrency(currentYear.quota)}</p>
                    <div className="flex items-center gap-2 text-sm opacity-80">
                      <ArrowRight className="w-4 h-4" />
                      <span>{currentYear.saasPercent}% SaaS / {currentYear.servicesPercent}% Services</span>
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Card className="p-6 bg-gradient-to-br from-indigo-500 to-indigo-600 text-white border-0 shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <DollarSign className="w-6 h-6" />
                      </div>
                      <Badge className="bg-white/20 text-white border-0">Earnings</Badge>
                    </div>
                    <p className="text-sm opacity-90 mb-1">Expected OTE</p>
                    <p className="text-3xl font-bold mb-2">{formatCurrency(currentYear.ote)}</p>
                    <div className="flex items-center gap-2 text-sm opacity-80">
                      <Star className="w-4 h-4" />
                      <span>{currentYear.commission}% Commission Rate</span>
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Card className="p-6 bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <TrendingUp className="w-6 h-6" />
                      </div>
                      <Badge className="bg-white/20 text-white border-0">ARR</Badge>
                    </div>
                    <p className="text-sm opacity-90 mb-1">Annual Recurring Revenue</p>
                    <p className="text-3xl font-bold mb-2">{formatCurrency(currentYear.arr)}</p>
                    <div className="flex items-center gap-2 text-sm opacity-80">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{currentYear.retention}% Retention Rate</span>
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02, y: -5 }} transition={{ type: 'spring', stiffness: 300 }}>
                  <Card className="p-6 bg-gradient-to-br from-pink-500 to-pink-600 text-white border-0 shadow-xl">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                        <Users className="w-6 h-6" />
                      </div>
                      <Badge className="bg-white/20 text-white border-0">Growth</Badge>
                    </div>
                    <p className="text-sm opacity-90 mb-1">Active Clients</p>
                    <p className="text-3xl font-bold mb-2">{currentYear.clients}</p>
                    <div className="flex items-center gap-2 text-sm opacity-80">
                      <UserPlus className="w-4 h-4" />
                      <span>Target Client Base</span>
                    </div>
                  </Card>
                </motion.div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card className="p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    3-Year Quota Progression
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={yearlyTargets}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="year" />
                      <YAxis tickFormatter={(value) => `$${value / 1000}K`} />
                      <Tooltip 
                        formatter={(value) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                      />
                      <Legend />
                      <Bar dataKey="quota" fill="#3b82f6" name="Quota" radius={[8, 8, 0, 0]} />
                      <Bar dataKey="ote" fill="#8b5cf6" name="OTE" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-indigo-600" />
                    ARR Growth Trajectory
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={yearlyTargets}>
                      <defs>
                        <linearGradient id="colorArr" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="year" />
                      <YAxis tickFormatter={(value) => `$${value / 1000}K`} />
                      <Tooltip 
                        formatter={(value) => formatCurrency(value)}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="arr" 
                        stroke="#6366f1" 
                        strokeWidth={3}
                        fillOpacity={1} 
                        fill="url(#colorArr)" 
                        name="ARR"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </Card>
              </div>

              {/* Base Compensation */}
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Briefcase className="w-5 h-5 text-purple-600" />
                  Base Compensation Structure
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <DollarSign className="w-5 h-5 text-blue-600" />
                      <h4 className="font-semibold">Base Salary</h4>
                    </div>
                    <p className="text-2xl font-bold text-blue-600">$65,000</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Annual base compensation</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Award className="w-5 h-5 text-purple-600" />
                      <h4 className="font-semibold">Equity Value Units</h4>
                    </div>
                    <p className="text-2xl font-bold text-purple-600">100,000 EVUs</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">20% vest Year 1, 80% over 4 years</p>
                  </div>
                  <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Target className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold">Work Allocation</h4>
                    </div>
                    <p className="text-2xl font-bold text-green-600">85% / 15%</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Sales (34h) / Service (6h)</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'compensation' && (
            <motion.div
              key="compensation"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-lg font-semibold mb-4">Year-by-Year Compensation Breakdown</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-slate-200 dark:border-slate-700">
                        <th className="text-left py-3 px-4 font-semibold">Year</th>
                        <th className="text-right py-3 px-4 font-semibold">Quota</th>
                        <th className="text-right py-3 px-4 font-semibold">Commission Rate</th>
                        <th className="text-right py-3 px-4 font-semibold">Expected OTE</th>
                        <th className="text-right py-3 px-4 font-semibold">Revenue Mix</th>
                      </tr>
                    </thead>
                    <tbody>
                      {yearlyTargets.map((year, idx) => (
                        <motion.tr 
                          key={idx}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.1 }}
                          className={`border-b border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors ${
                            idx === selectedYear ? 'bg-blue-50 dark:bg-blue-950' : ''
                          }`}
                        >
                          <td className="py-3 px-4 font-medium">{year.year}</td>
                          <td className="py-3 px-4 text-right">{formatCurrency(year.quota)}</td>
                          <td className="py-3 px-4 text-right">{year.commission}%</td>
                          <td className="py-3 px-4 text-right font-semibold text-blue-600">{formatCurrency(year.ote)}</td>
                          <td className="py-3 px-4 text-right">{year.saasPercent}% SaaS / {year.servicesPercent}% Services</td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                <Card className="p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <PieChart className="w-5 h-5 text-blue-600" />
                    Revenue Mix Evolution
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={yearlyTargets}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="year" />
                      <YAxis tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        formatter={(value) => `${value}%`}
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                      />
                      <Legend />
                      <Line 
                        type="monotone" 
                        dataKey="saasPercent" 
                        stroke="#3b82f6" 
                        strokeWidth={3}
                        name="SaaS %" 
                        dot={{ r: 6 }}
                      />
                      <Line 
                        type="monotone" 
                        dataKey="servicesPercent" 
                        stroke="#8b5cf6" 
                        strokeWidth={3}
                        name="Services %" 
                        dot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </Card>

                <Card className="p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    Client Growth Target
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={yearlyTargets}>
                      <CartesianGrid strokeDasharray="3 3" opacity={0.3} />
                      <XAxis dataKey="year" />
                      <YAxis />
                      <Tooltip 
                        contentStyle={{ borderRadius: '8px', border: '1px solid #e2e8f0' }}
                      />
                      <Legend />
                      <Bar dataKey="clients" fill="#8b5cf6" name="Active Clients" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </Card>
              </div>

              <Card className="p-6 shadow-xl">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-600" />
                  Performance Tier Structure
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {performanceTiers.map((tier, idx) => (
                    <motion.div
                      key={tier.tier}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`p-5 rounded-xl border-2 shadow-lg ${
                        tier.color === 'orange' ? 'border-orange-400 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900' :
                        tier.color === 'slate' ? 'border-slate-400 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900' :
                        tier.color === 'yellow' ? 'border-yellow-400 bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-950 dark:to-yellow-900' :
                        'border-purple-400 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <Trophy className={`w-6 h-6 ${
                          tier.color === 'orange' ? 'text-orange-600' :
                          tier.color === 'slate' ? 'text-slate-600' :
                          tier.color === 'yellow' ? 'text-yellow-600' :
                          'text-purple-600'
                        }`} />
                        <h4 className="font-bold text-lg">{tier.tier}</h4>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        <strong>Range:</strong> {tier.range}
                      </p>
                      <p className="text-sm font-medium">{tier.reward}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'products' && (
            <motion.div
              key="products"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Rocket className="w-5 h-5 text-blue-600" />
                  Software Products
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {products.map((product, idx) => (
                    <motion.div
                      key={product.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className={`p-6 rounded-xl bg-gradient-to-br ${product.color} text-white shadow-xl`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <h4 className="font-bold text-xl">{product.name}</h4>
                        <Badge className="bg-white/20 text-white border-0">{product.target}</Badge>
                      </div>
                      <p className="text-sm opacity-90 mb-4 italic">"{product.pitch}"</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Star className="w-4 h-4" />
                          <span><strong>Lever:</strong> {product.lever}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <ArrowRight className="w-4 h-4" />
                          <span><strong>Upsell:</strong> {product.upsell}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 shadow-xl">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Settings className="w-5 h-5 text-purple-600" />
                  Professional & Managed Services
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {services.map((service, idx) => (
                    <motion.div
                      key={service.name}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="p-5 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-lg hover:shadow-xl transition-all"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                          <Settings className="w-5 h-5 text-white" />
                        </div>
                        <h4 className="font-bold">{service.name}</h4>
                      </div>
                      <p className="text-2xl font-bold text-blue-600 mb-2">{service.value}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-2">
                        <strong>Duration:</strong> {service.duration}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{service.description}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'channels' && (
            <motion.div
              key="channels"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Network className="w-5 h-5 text-blue-600" />
                  Sales Channel Mix (% of Quota)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                  {channelMix.map((channel, idx) => {
                    const Icon = channel.icon
                    return (
                      <motion.div
                        key={channel.channel}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.05, y: -5 }}
                        className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-2 border-blue-200 dark:border-blue-800 shadow-lg"
                      >
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <h4 className="font-semibold text-sm">{channel.channel}</h4>
                        </div>
                        <p className="text-3xl font-bold text-blue-600">{channel.percent}%</p>
                      </motion.div>
                    )
                  })}
                </div>
                <ResponsiveContainer width="100%" height={300}>
                  <RePieChart>
                    <Pie
                      data={channelMix}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ channel, percent }) => `${channel}: ${percent}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="percent"
                    >
                      {channelMix.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </RePieChart>
                </ResponsiveContainer>
              </Card>

              <Card className="p-6 shadow-xl">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  Lead Scoring Framework
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  Threshold: <strong className="text-blue-600">50+ points</strong> = SQL handoff to Client Growth Partner
                </p>
                <div className="space-y-3">
                  {leadScoring.map((item, idx) => (
                    <motion.div
                      key={item.action}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                    >
                      <div className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                        <span className="font-medium">{item.action}</span>
                      </div>
                      <Badge className="bg-blue-600 text-white">+{item.points} points</Badge>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'performance' && (
            <motion.div
              key="performance"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-blue-600" />
                  Key Performance Indicators
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {kpiMetrics.map((kpi, idx) => (
                    <motion.div
                      key={kpi.metric}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="p-5 rounded-xl bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 border-2 border-slate-200 dark:border-slate-700 shadow-lg"
                    >
                      <h4 className="font-bold text-lg mb-2">{kpi.metric}</h4>
                      <p className="text-2xl font-bold text-blue-600 mb-2">{kpi.target}</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{kpi.description}</p>
                    </motion.div>
                  ))}
                </div>
              </Card>

              <Card className="p-6 shadow-xl">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-purple-600" />
                  Conference Strategy (4 Per Year)
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {conferences.map((conf, idx) => (
                    <motion.div
                      key={conf.quarter}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border-2 border-blue-200 dark:border-blue-800 shadow-lg"
                    >
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className="bg-blue-600 text-white">{conf.quarter}</Badge>
                        <h4 className="font-bold">{conf.event}</h4>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm">
                          <Target className="w-4 h-4 text-blue-600" />
                          <span><strong>Goal:</strong> {conf.goal}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
                          <span><strong>Execution:</strong> {conf.execution}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {activeSection === 'strategy' && (
            <motion.div
              key="strategy"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-600" />
                  Predictable Growth Framework
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-2 border-blue-200 dark:border-blue-800"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">1</div>
                      <h4 className="font-bold">Short-term Profitability</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Generate immediate revenue through services & retainers
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100 dark:from-indigo-950 dark:to-indigo-900 border-2 border-indigo-200 dark:border-indigo-800"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">2</div>
                      <h4 className="font-bold">Long-term Stability</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Build recurring ARR through 3-year SaaS contracts
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-2 border-purple-200 dark:border-purple-800"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">3</div>
                      <h4 className="font-bold">AI Forecasting</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Leverage CRMCoPilot.AI + Zoho Analytics for predictions
                    </p>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="p-5 rounded-xl bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-950 dark:to-pink-900 border-2 border-pink-200 dark:border-pink-800"
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center text-white font-bold">4</div>
                      <h4 className="font-bold">Performance Reviews</h4>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Quarterly reviews linked to quotas & renewals
                    </p>
                  </motion.div>
                </div>
              </Card>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Users className="w-5 h-5 text-purple-600" />
                    Sales Team Structure
                  </h3>
                  <div className="space-y-3">
                    {[
                      { role: 'Client Growth Partner', focus: 'New business + upsell' },
                      { role: 'Implementation Specialist', focus: 'CRM setup & migration' },
                      { role: 'Customer Success Manager', focus: 'Renewals + growth' },
                      { role: 'Marketing Coordinator', focus: 'Campaigns + tracking' }
                    ].map((member, idx) => (
                      <motion.div
                        key={member.role}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700"
                      >
                        <h4 className="font-bold mb-1">{member.role}</h4>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{member.focus}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                    <p className="text-sm"><strong>Sales-to-CSM Ratio:</strong> 1:25 clients</p>
                    <p className="text-sm mt-1"><strong>Hiring Rule:</strong> Add 1 rep per $400K ARR growth</p>
                  </div>
                </Card>

                <Card className="p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <Rocket className="w-5 h-5 text-blue-600" />
                    Retention & LTV Goals
                  </h3>
                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-2 border-green-200 dark:border-green-800">
                      <h4 className="font-bold mb-2">1-Year Retention</h4>
                      <p className="text-4xl font-bold text-green-600">75%</p>
                    </div>
                    <div className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-2 border-blue-200 dark:border-blue-800">
                      <h4 className="font-bold mb-2">3-Year Retention</h4>
                      <p className="text-4xl font-bold text-blue-600">90%</p>
                    </div>
                    <div className="p-5 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-2 border-purple-200 dark:border-purple-800">
                      <h4 className="font-bold mb-2">Customer LTV</h4>
                      <p className="text-4xl font-bold text-purple-600">$4.5K - $9K</p>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}

          {activeSection === 'cadence' && (
            <motion.div
              key="cadence"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Sales Activity Cadence
                </h2>
                <p className="text-slate-600 dark:text-slate-400">Weekly and monthly targets for consistent pipeline generation</p>
              </div>

              {/* Weekly Targets */}
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-blue-600" />
                  Weekly Activity Targets
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950 dark:to-cyan-950 border-2 border-blue-200 dark:border-blue-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                        <Phone className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Outbound Calls</h4>
                    </div>
                    <p className="text-4xl font-bold text-blue-600 mb-1">100</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">calls per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-2 border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
                        <Mail className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Emails Sent</h4>
                    </div>
                    <p className="text-4xl font-bold text-purple-600 mb-1">150</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">emails per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-2 border-green-200 dark:border-green-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                        <MessageSquare className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">LinkedIn Outreach</h4>
                    </div>
                    <p className="text-4xl font-bold text-green-600 mb-1">50</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">connections per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950 dark:to-amber-950 border-2 border-orange-200 dark:border-orange-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
                        <Calendar className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Demos Booked</h4>
                    </div>
                    <p className="text-4xl font-bold text-orange-600 mb-1">8-10</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">demos per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-indigo-50 to-blue-50 dark:from-indigo-950 dark:to-blue-950 border-2 border-indigo-200 dark:border-indigo-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Discovery Calls</h4>
                    </div>
                    <p className="text-4xl font-bold text-indigo-600 mb-1">12-15</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">calls per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-pink-50 to-rose-50 dark:from-pink-950 dark:to-rose-950 border-2 border-pink-200 dark:border-pink-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-pink-600 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Proposals Sent</h4>
                    </div>
                    <p className="text-4xl font-bold text-pink-600 mb-1">5-7</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">proposals per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950 dark:to-cyan-950 border-2 border-teal-200 dark:border-teal-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-teal-600 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Follow-ups</h4>
                    </div>
                    <p className="text-4xl font-bold text-teal-600 mb-1">30-40</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">follow-ups per week</p>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} className="p-5 rounded-xl bg-gradient-to-br from-violet-50 to-purple-50 dark:from-violet-950 dark:to-purple-950 border-2 border-violet-200 dark:border-violet-800">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-violet-600 rounded-lg flex items-center justify-center">
                        <Target className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="font-bold">Meetings Set</h4>
                    </div>
                    <p className="text-4xl font-bold text-violet-600 mb-1">6-8</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">meetings per week</p>
                  </motion.div>
                </div>
              </Card>

              {/* Monthly Targets */}
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-600" />
                  Monthly Activity Targets
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950 border border-blue-200 dark:border-blue-800">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold">Total Outreach</h4>
                        <Phone className="w-5 h-5 text-blue-600" />
                      </div>
                      <p className="text-3xl font-bold text-blue-600 mb-1">400-500</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Calls + Emails combined</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border border-green-200 dark:border-green-800">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold">Qualified Leads</h4>
                        <UserPlus className="w-5 h-5 text-green-600" />
                      </div>
                      <p className="text-3xl font-bold text-green-600 mb-1">40-50</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">SQLs generated per month</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border border-purple-200 dark:border-purple-800">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold">Demos Conducted</h4>
                        <Calendar className="w-5 h-5 text-purple-600" />
                      </div>
                      <p className="text-3xl font-bold text-purple-600 mb-1">32-40</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Product demos per month</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-950 dark:to-amber-950 border border-orange-200 dark:border-orange-800">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold">Proposals Submitted</h4>
                        <FileText className="w-5 h-5 text-orange-600" />
                      </div>
                      <p className="text-3xl font-bold text-orange-600 mb-1">20-28</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Formal proposals per month</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-950 dark:to-cyan-950 border border-teal-200 dark:border-teal-800">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold">Deals Closed</h4>
                        <Trophy className="w-5 h-5 text-teal-600" />
                      </div>
                      <p className="text-3xl font-bold text-teal-600 mb-1">8-12</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">New customers per month</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-5 rounded-xl bg-gradient-to-br from-rose-50 to-pink-50 dark:from-rose-950 dark:to-pink-950 border border-rose-200 dark:border-rose-800">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="font-bold">Pipeline Value</h4>
                        <DollarSign className="w-5 h-5 text-rose-600" />
                      </div>
                      <p className="text-3xl font-bold text-rose-600 mb-1">$75K-$90K</p>
                      <p className="text-sm text-slate-600 dark:text-slate-400">New pipeline added monthly</p>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Activity Breakdown Chart */}
              <Card className="p-6 shadow-xl">
                <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-indigo-600" />
                  Weekly Activity Breakdown
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={[
                    { activity: 'Calls', target: 100, actual: 95 },
                    { activity: 'Emails', target: 150, actual: 142 },
                    { activity: 'LinkedIn', target: 50, actual: 48 },
                    { activity: 'Demos', target: 9, actual: 10 },
                    { activity: 'Proposals', target: 6, actual: 7 },
                    { activity: 'Meetings', target: 7, actual: 8 }
                  ]}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="activity" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="target" fill="#8b5cf6" name="Weekly Target" />
                    <Bar dataKey="actual" fill="#3b82f6" name="Current Week" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          )}

          {activeSection === 'outreach' && (
            <motion.div
              key="outreach"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-6">
                <h2 className="text-3xl font-bold mb-2 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Sales Outreach Playbook
                </h2>
                <p className="text-slate-600 dark:text-slate-400">Structured, repeatable, and scalable outreach strategies for every lead type</p>
              </div>

              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <motion.div whileHover={{ scale: 1.02, y: -5 }}>
                  <Card className="p-6 bg-gradient-to-br from-green-500 to-emerald-600 text-white border-0 shadow-xl h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <CheckCircle2 className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold">Engaged Leads</h3>
                    </div>
                    <p className="text-white/90 mb-3">Warm leads who interacted with marketing</p>
                    <div className="space-y-2 text-sm">
                      <p>✓ 7-10 day conversion cycle</p>
                      <p>✓ LinkedIn + Email + Phone</p>
                      <p>✓ Score &gt;50 trigger</p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02, y: -5 }}>
                  <Card className="p-6 bg-gradient-to-br from-orange-500 to-amber-600 text-white border-0 shadow-xl h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <Zap className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold">Unengaged Leads</h3>
                    </div>
                    <p className="text-white/90 mb-3">Dormant contacts requiring reactivation</p>
                    <div className="space-y-2 text-sm">
                      <p>✓ 14-day reactivation cycle</p>
                      <p>✓ Educational tone</p>
                      <p>✓ 30+ days no activity</p>
                    </div>
                  </Card>
                </motion.div>

                <motion.div whileHover={{ scale: 1.02, y: -5 }}>
                  <Card className="p-6 bg-gradient-to-br from-blue-500 to-indigo-600 text-white border-0 shadow-xl h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                        <Globe className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold">Cold Leads (Apollo)</h3>
                    </div>
                    <p className="text-white/90 mb-3">New prospects with no brand awareness</p>
                    <div className="space-y-2 text-sm">
                      <p>✓ 15-day warm-up cycle</p>
                      <p>✓ Credibility building</p>
                      <p>✓ 5x5x5 persistence rule</p>
                    </div>
                  </Card>
                </motion.div>
              </div>

              {/* Engaged Leads Sequence */}
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  Engaged Leads - 10-Day Sequence
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">For leads who already interacted with marketing (opened emails, downloaded content, attended webinars)</p>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-slate-200 dark:border-slate-700">
                        <th className="text-left p-3 font-semibold">Day</th>
                        <th className="text-left p-3 font-semibold">Channel</th>
                        <th className="text-left p-3 font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-blue-600">Day 1</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Linkedin className="w-4 h-4" />LinkedIn</span></td>
                        <td className="p-3">Send connection request with personalized note referencing their engagement</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-blue-600">Day 2</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Thank them for engaging and offer a short call to discuss automation potential</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-blue-600">Day 4</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Phone className="w-4 h-4" />Phone</span></td>
                        <td className="p-3">Call to confirm they received email; reference specific benefit</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-blue-600">Day 6</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Share relevant case study or success story</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-blue-600">Day 9</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><MessageSquare className="w-4 h-4" />LinkedIn/SMS</span></td>
                        <td className="p-3">Brief reminder or check-in about automation opportunities</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-600" />
                    Automation Triggers
                  </h4>
                  <ul className="text-sm space-y-1 text-slate-700 dark:text-slate-300">
                    <li>• Auto-trigger when engagement score &gt;50 in Zoho CRM or EngageProCRM.ai</li>
                    <li>• Assign follow-up tasks based on LinkedIn connection acceptance</li>
                    <li>• Use CRMCoPilot.AI to auto-generate follow-up email drafts</li>
                  </ul>
                </div>
              </Card>

              {/* Unengaged Leads Sequence */}
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5 text-orange-600" />
                  Unengaged Leads - 14-Day Sequence
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">For contacts in CRM who haven't responded or interacted - requires reactivation</p>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-slate-200 dark:border-slate-700">
                        <th className="text-left p-3 font-semibold">Day</th>
                        <th className="text-left p-3 font-semibold">Channel</th>
                        <th className="text-left p-3 font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-orange-600">Day 1</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Reintroduce company value; mention CRMCoPilot.AI and EngageProCRM.ai</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-orange-600">Day 3</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Linkedin className="w-4 h-4" />LinkedIn</span></td>
                        <td className="p-3">Connect or comment on a relevant post</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-orange-600">Day 5</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Address common pain point about automating outreach</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-orange-600">Day 8</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Phone className="w-4 h-4" />Phone</span></td>
                        <td className="p-3">Ask if they're exploring new CRM or automation options</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-orange-600">Day 12</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Offer free trial or assessment call</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-orange-600">Day 14</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><MessageSquare className="w-4 h-4" />SMS</span></td>
                        <td className="p-3">Simple check-in about exploring automation tools</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 p-4 bg-orange-50 dark:bg-orange-950 rounded-lg border border-orange-200 dark:border-orange-800">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-orange-600" />
                    Automation Triggers
                  </h4>
                  <ul className="text-sm space-y-1 text-slate-700 dark:text-slate-300">
                    <li>• Reactivate leads with no engagement for 30+ days using EngageProCRM.ai workflow</li>
                    <li>• Auto-tag as "Dormant – Outreach" in Zoho CRM</li>
                    <li>• Assign to done-for-you calling team if unresponsive after 2 emails</li>
                  </ul>
                </div>
              </Card>

              {/* Cold Leads Sequence */}
              <Card className="p-6 shadow-xl mb-6">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-blue-600" />
                  Cold Leads (Apollo) - 15-Day Sequence
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6">For completely new prospects with no brand awareness - warm them up and build trust</p>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-slate-200 dark:border-slate-700">
                        <th className="text-left p-3 font-semibold">Day</th>
                        <th className="text-left p-3 font-semibold">Channel</th>
                        <th className="text-left p-3 font-semibold">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-indigo-600">Day 1</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Personalized cold outreach introducing CRM Experts Online + value</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-indigo-600">Day 3</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Linkedin className="w-4 h-4" />LinkedIn</span></td>
                        <td className="p-3">Connection request mentioning shared industry or challenge</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-indigo-600">Day 6</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Send case study or testimonial for credibility</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-indigo-600">Day 9</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Phone className="w-4 h-4" />Phone</span></td>
                        <td className="p-3">Light intro by rep or done-for-you calling team</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-indigo-600">Day 12</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><Mail className="w-4 h-4" />Email</span></td>
                        <td className="p-3">Invite to try CRMCoPilot.AI or schedule discovery call</td>
                      </tr>
                      <tr className="border-b border-slate-100 dark:border-slate-800">
                        <td className="p-3"><Badge className="bg-indigo-600">Day 15</Badge></td>
                        <td className="p-3"><span className="flex items-center gap-2"><MessageSquare className="w-4 h-4" />SMS</span></td>
                        <td className="p-3">Short follow-up message confirming interest</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-blue-600" />
                    Automation Triggers
                  </h4>
                  <ul className="text-sm space-y-1 text-slate-700 dark:text-slate-300">
                    <li>• Build Cold Lead Nurture Sequence in EngageProCRM.ai with 3 emails, 1 LinkedIn touch</li>
                    <li>• Use CRMCoPilot.AI to auto-generate follow-up variations based on replies</li>
                    <li>• Add "warm-up" tag in Zoho CRM once lead clicks or replies</li>
                  </ul>
                </div>
              </Card>

              {/* Sales Coaching & Best Practices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 shadow-xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-purple-600" />
                    Sales Coaching Guidance
                  </h3>
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                      <h4 className="font-semibold mb-2">Engaged Leads</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300">Curious → consultative tone</p>
                    </div>
                    <div className="p-4 bg-orange-50 dark:bg-orange-950 rounded-lg border border-orange-200 dark:border-orange-800">
                      <h4 className="font-semibold mb-2">Unengaged Leads</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300">Empathetic → problem-solving tone</p>
                    </div>
                    <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                      <h4 className="font-semibold mb-2">Cold Leads</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300">Credibility + brevity → professional and data-backed tone</p>
                    </div>
                    <div className="p-4 bg-purple-50 dark:bg-purple-950 rounded-lg border border-purple-200 dark:border-purple-800">
                      <h4 className="font-semibold mb-2">5x5x5 Persistence Rule</h4>
                      <p className="text-sm text-slate-700 dark:text-slate-300">5 touches across 5 channels over 5–10 business days</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-6 shadow-xl">
                  <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Settings className="w-5 h-5 text-indigo-600" />
                    Technology Integration
                  </h3>
                  <div className="space-y-3">
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold mb-1 flex items-center gap-2">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                        Zoho CRM
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Central hub for lead scoring, tagging, and activity tracking</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold mb-1 flex items-center gap-2">
                        <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
                        EngageProCRM.ai
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Manage sequences, automate workflows, track multichannel engagement</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold mb-1 flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                        CRMCoPilot.AI
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">AI assists with email drafting, personalization, follow-up timing</p>
                    </div>
                    <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700">
                      <h4 className="font-bold mb-1 flex items-center gap-2">
                        <div className="w-2 h-2 bg-orange-600 rounded-full"></div>
                        Done-for-You Calling
                      </h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">Integrate via Zoho or EngageProCRM using task assignment workflows</p>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm mt-12">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              CRM Experts Online - Sales Playbook 2025-2028
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
              <span>Period: <strong className="text-blue-600">Oct 15, 2025 – Jun 30, 2028</strong></span>
              <span>•</span>
              <span>Role: <strong className="text-purple-600">Client Growth Partner</strong></span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App


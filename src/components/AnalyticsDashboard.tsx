import React, { useMemo, useState, Component } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, TrendingUp, Users, Calendar, MapPin } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, BarChart, Bar } from 'recharts';
// --- State-specific Data ---
const stateDataMap: Record<string, any> = {
  OR: {
    lineData: [{
      name: 'Jan',
      value: 125000
    }, {
      name: 'Feb',
      value: 145000
    }, {
      name: 'Mar',
      value: 135000
    }, {
      name: 'Apr',
      value: 165000
    }, {
      name: 'May',
      value: 180000
    }, {
      name: 'Jun',
      value: 190000
    }, {
      name: 'Jul',
      value: 200000
    }, {
      name: 'Aug',
      value: 195000
    }, {
      name: 'Sep',
      value: 215000
    }, {
      name: 'Oct',
      value: 230000
    }, {
      name: 'Nov',
      value: 235000
    }, {
      name: 'Dec',
      value: 240000
    }],
    pieData: [{
      name: 'Male',
      value: 48.5,
      color: '#3b82f6'
    }, {
      name: 'Female',
      value: 49.8,
      color: '#ec4899'
    }, {
      name: 'Other',
      value: 1.7,
      color: '#a855f7'
    }],
    updateTypeData: [{
      name: 'New Enrolments',
      value: 45
    }, {
      name: 'Demographic Updates',
      value: 32
    }, {
      name: 'Address/Mobile',
      value: 23
    }],
    summary: {
      total: '21,10,000',
      adult: '78.4%',
      districts: '18/30'
    },
    kpis: {
      urban: '61%',
      rural: '39%',
      daily: '7,850'
    },
    insights: [{
      icon: '📈',
      text: 'Updates grew +8.2% MoM'
    }, {
      icon: '👥',
      text: 'Dominant age group: 18–35 (42%)'
    }, {
      icon: '🏆',
      text: 'Peak month: December (240K)'
    }]
  },
  MH: {
    lineData: [{
      name: 'Jan',
      value: 180000
    }, {
      name: 'Feb',
      value: 195000
    }, {
      name: 'Mar',
      value: 185000
    }, {
      name: 'Apr',
      value: 210000
    }, {
      name: 'May',
      value: 225000
    }, {
      name: 'Jun',
      value: 240000
    }, {
      name: 'Jul',
      value: 255000
    }, {
      name: 'Aug',
      value: 250000
    }, {
      name: 'Sep',
      value: 270000
    }, {
      name: 'Oct',
      value: 285000
    }, {
      name: 'Nov',
      value: 290000
    }, {
      name: 'Dec',
      value: 305000
    }],
    pieData: [{
      name: 'Male',
      value: 49.2,
      color: '#3b82f6'
    }, {
      name: 'Female',
      value: 49.5,
      color: '#ec4899'
    }, {
      name: 'Other',
      value: 1.3,
      color: '#a855f7'
    }],
    updateTypeData: [{
      name: 'New Enrolments',
      value: 52
    }, {
      name: 'Demographic Updates',
      value: 28
    }, {
      name: 'Address/Mobile',
      value: 20
    }],
    summary: {
      total: '28,90,000',
      adult: '81.2%',
      districts: '25/36'
    },
    kpis: {
      urban: '73%',
      rural: '27%',
      daily: '9,633'
    },
    insights: [{
      icon: '📈',
      text: 'Highest updates in December'
    }, {
      icon: '👥',
      text: 'Balanced gender ratio'
    }, {
      icon: '🏙️',
      text: 'Strong urban participation'
    }]
  },
  TN: {
    lineData: [{
      name: 'Jan',
      value: 160000
    }, {
      name: 'Feb',
      value: 175000
    }, {
      name: 'Mar',
      value: 165000
    }, {
      name: 'Apr',
      value: 185000
    }, {
      name: 'May',
      value: 200000
    }, {
      name: 'Jun',
      value: 210000
    }, {
      name: 'Jul',
      value: 225000
    }, {
      name: 'Aug',
      value: 220000
    }, {
      name: 'Sep',
      value: 240000
    }, {
      name: 'Oct',
      value: 255000
    }, {
      name: 'Nov',
      value: 260000
    }, {
      name: 'Dec',
      value: 275000
    }],
    pieData: [{
      name: 'Male',
      value: 49.8,
      color: '#3b82f6'
    }, {
      name: 'Female',
      value: 49.0,
      color: '#ec4899'
    }, {
      name: 'Other',
      value: 1.2,
      color: '#a855f7'
    }],
    updateTypeData: [{
      name: 'New Enrolments',
      value: 48
    }, {
      name: 'Demographic Updates',
      value: 30
    }, {
      name: 'Address/Mobile',
      value: 22
    }],
    summary: {
      total: '26,70,000',
      adult: '80.1%',
      districts: '28/38'
    },
    kpis: {
      urban: '68%',
      rural: '32%',
      daily: '8,900'
    },
    insights: [{
      icon: '📈',
      text: 'Consistent growth trend'
    }, {
      icon: '👥',
      text: 'High youth participation'
    }, {
      icon: '🏆',
      text: 'Above national average'
    }]
  }
};
// Default to Odisha data for other states
const getStateData = (code: string) => {
  return stateDataMap[code] || stateDataMap.OR;
};
// --- State Data ---
const indianStates = [{
  name: 'Odisha',
  code: 'OR'
}, {
  name: 'Maharashtra',
  code: 'MH'
}, {
  name: 'Tamil Nadu',
  code: 'TN'
}, {
  name: 'Karnataka',
  code: 'KA'
}, {
  name: 'Kerala',
  code: 'KL'
}, {
  name: 'Gujarat',
  code: 'GJ'
}, {
  name: 'Rajasthan',
  code: 'RJ'
}, {
  name: 'West Bengal',
  code: 'WB'
}, {
  name: 'Uttar Pradesh',
  code: 'UP'
}, {
  name: 'Madhya Pradesh',
  code: 'MP'
}];
// --- State Map Component ---
const StateMapIcon = ({
  stateName
}: {
  stateName: string;
}) => {
  return <div className="flex items-center gap-2">
      <svg width="32" height="32" viewBox="0 0 100 100" className="text-blue-600" fill="currentColor">
        <path d="M20,30 L30,20 L50,25 L70,20 L80,35 L75,60 L60,80 L40,85 L25,70 L20,50 Z" />
      </svg>
    </div>;
};
export function AnalyticsDashboard() {
  const [selectedState, setSelectedState] = useState(indianStates[0]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // Get state-specific data
  const stateData = useMemo(() => getStateData(selectedState.code), [selectedState.code]);
  return <div className="min-h-screen w-full">
      {/* Sticky Header */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Left: Branding & Title */}
            <div className="flex items-center gap-4">
              <StateMapIcon stateName={selectedState.name} />
              <div>
                <h1 className="text-xl md:text-2xl font-bold text-gray-900 leading-tight">
                  {selectedState.name} — Aadhaar Insights
                </h1>
                <p className="text-sm text-gray-500 font-medium">
                  December 2024 • Official Dashboard
                </p>
              </div>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center gap-4">
              {/* State Dropdown */}
              <div className="relative">
                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 hover:border-gray-400 transition-all shadow-sm">
                  <span className="hidden sm:inline">Switch State:</span>
                  <span className="text-gray-900 font-semibold">
                    {selectedState.name}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && <>
                      <div className="fixed inset-0 z-10" onClick={() => setIsDropdownOpen(false)} />
                      <motion.div initial={{
                    opacity: 0,
                    y: 8,
                    scale: 0.95
                  }} animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1
                  }} exit={{
                    opacity: 0,
                    y: 8,
                    scale: 0.95
                  }} transition={{
                    duration: 0.15,
                    ease: 'easeOut'
                  }} className="absolute right-0 top-full mt-2 w-64 bg-white border border-gray-200 rounded-xl shadow-xl z-20 py-2 overflow-hidden ring-1 ring-black/5">
                        <div className="px-4 py-2 border-b border-gray-100 mb-1">
                          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                            Select Region
                          </span>
                        </div>
                        <div className="max-h-[320px] overflow-y-auto">
                          {indianStates.map(state => <button key={state.code} onClick={() => {
                        setSelectedState(state);
                        setIsDropdownOpen(false);
                      }} className={`w-full text-left px-4 py-2.5 text-sm transition-colors flex items-center justify-between group ${selectedState.code === state.code ? 'bg-blue-50 text-blue-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`}>
                              {state.name}
                              {selectedState.code === state.code && <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />}
                            </button>)}
                        </div>
                      </motion.div>
                    </>}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Insight Chips */}
        <motion.div initial={{
        opacity: 0,
        y: 10
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.1
      }} className="flex flex-wrap gap-3">
          {stateData.insights.map((insight: any, index: number) => <div key={index} className="inline-flex items-center gap-2.5 px-4 py-2 bg-white border border-blue-100 rounded-full text-sm font-medium text-gray-700 shadow-sm hover:shadow-md hover:border-blue-200 transition-all cursor-default">
              <span className="text-lg">{insight.icon}</span>
              <span>{insight.text}</span>
            </div>)}
        </motion.div>

        {/* Main Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Line Chart (2 columns) */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.2
        }} className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Monthly Aadhaar Updates Trend
                </h3>
                <p className="text-sm text-gray-500">
                  Volume of updates processed over the last 12 months
                </p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stateData.lineData} margin={{
                top: 10,
                right: 10,
                bottom: 5,
                left: -10
              }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
                  fill: '#6b7280',
                  fontSize: 12
                }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{
                  fill: '#6b7280',
                  fontSize: 12
                }} tickFormatter={value => `${value / 1000}K`} dx={-10} />
                  <Tooltip contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                  padding: '12px'
                }} formatter={(value: number) => [`${value.toLocaleString()}`, 'Updates']} />
                  <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={3} dot={{
                  r: 4,
                  fill: '#2563eb',
                  strokeWidth: 2,
                  stroke: '#fff'
                }} activeDot={{
                  r: 6,
                  strokeWidth: 0
                }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Right: Donut Chart (1 column) */}
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.3
        }} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col">
            <div className="flex items-center justify-between mb-2">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Gender Distribution
                </h3>
                <p className="text-sm text-gray-500">Demographic breakdown</p>
              </div>
              <div className="p-2 bg-pink-50 rounded-lg text-pink-600">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="flex-1 min-h-[300px] flex items-center justify-center relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={stateData.pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value" cornerRadius={6}>
                    {stateData.pieData.map((entry: any, index: number) => <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />)}
                  </Pie>
                  <Legend verticalAlign="bottom" height={36} iconType="circle" formatter={(value, entry: any) => <span className="text-xs font-medium text-gray-600 ml-1">
                        {value} <span className="text-gray-400 mx-1">|</span>{' '}
                        {entry.payload.value}%
                      </span>} />
                  <Tooltip contentStyle={{
                  borderRadius: '8px',
                  border: 'none',
                  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
                }} />
                </PieChart>
              </ResponsiveContainer>
              {/* Center Text */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none pb-8">
                <div className="text-center">
                  <span className="block text-3xl font-bold text-gray-900">
                    100%
                  </span>
                  <span className="text-xs text-gray-500 uppercase tracking-wide">
                    Total
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.4
        }} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <MapPin className="w-24 h-24 text-blue-600 transform rotate-12 translate-x-4 -translate-y-4" />
            </div>
            <div className="relative z-10">
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                Urban Share
              </div>
              <div className="text-4xl font-bold text-gray-900 tracking-tight">
                {stateData.kpis.urban}
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>+2.4% from last month</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.5
        }} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <MapPin className="w-24 h-24 text-green-600 transform -rotate-12 translate-x-4 -translate-y-4" />
            </div>
            <div className="relative z-10">
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                Rural Share
              </div>
              <div className="text-4xl font-bold text-gray-900 tracking-tight">
                {stateData.kpis.rural}
              </div>
              <div className="mt-4 flex items-center text-sm text-gray-500 font-medium">
                <span>Stable distribution</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: 0.6
        }} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Calendar className="w-24 h-24 text-purple-600 transform rotate-6 translate-x-4 -translate-y-4" />
            </div>
            <div className="relative z-10">
              <div className="text-sm font-medium text-gray-500 uppercase tracking-wider mb-1">
                Avg Daily Updates
              </div>
              <div className="text-4xl font-bold text-gray-900 tracking-tight">
                {stateData.kpis.daily}
              </div>
              <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>High activity volume</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Update Type Distribution */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.7
      }} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="mb-6">
            <h3 className="text-lg font-bold text-gray-900">
              Update Type Distribution
            </h3>
            <p className="text-sm text-gray-500">
              Breakdown by category of service request
            </p>
          </div>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stateData.updateTypeData} margin={{
              top: 5,
              right: 10,
              bottom: 5,
              left: -10
            }} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
                <XAxis type="number" axisLine={false} tickLine={false} tick={{
                fill: '#6b7280',
                fontSize: 12
              }} tickFormatter={value => `${value}%`} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={140} tick={{
                fill: '#374151',
                fontSize: 13,
                fontWeight: 500
              }} />
                <Tooltip cursor={{
                fill: '#f9fafb'
              }} contentStyle={{
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)'
              }} formatter={(value: number) => [`${value}%`, 'Share']} />
                <Bar dataKey="value" fill="#2563eb" radius={[0, 4, 4, 0]} barSize={32}>
                  {stateData.updateTypeData.map((entry: any, index: number) => <Cell key={`cell-${index}`} fill={index === 0 ? '#2563eb' : index === 1 ? '#60a5fa' : '#93c5fd'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Summary Section */}
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        delay: 0.8
      }} className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-100 rounded-xl p-8 shadow-sm">
          <h3 className="text-lg font-bold text-amber-900 mb-6 flex items-center gap-2">
            <span className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-600">
              <TrendingUp className="w-5 h-5" />
            </span>
            Executive Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col">
              <span className="text-sm text-amber-700 font-medium mb-1">
                Total Processed
              </span>
              <span className="text-3xl font-bold text-gray-900">
                {stateData.summary.total}
              </span>
              <span className="text-xs text-amber-600 mt-2">
                Across all centers
              </span>
            </div>
            <div className="flex flex-col border-l border-amber-200 pl-8 md:border-l-0 md:pl-0 md:border-l md:border-amber-200 md:pl-8">
              <span className="text-sm text-amber-700 font-medium mb-1">
                Adult Population (18+)
              </span>
              <span className="text-3xl font-bold text-gray-900">
                {stateData.summary.adult}
              </span>
              <span className="text-xs text-amber-600 mt-2">
                Coverage ratio
              </span>
            </div>
            <div className="flex flex-col border-l border-amber-200 pl-8 md:border-l-0 md:pl-0 md:border-l md:border-amber-200 md:pl-8">
              <span className="text-sm text-amber-700 font-medium mb-1">
                High Performing Districts
              </span>
              <span className="text-3xl font-bold text-gray-900">
                {stateData.summary.districts}
              </span>
              <span className="text-xs text-amber-600 mt-2">
                Above national benchmark
              </span>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <div className="border-t border-gray-200 pt-8 mt-12 pb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>
              © 2024 Unique Identification Authority of India. All rights
              reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="hover:text-gray-900 cursor-pointer transition-colors">
                Privacy Policy
              </span>
              <span className="hover:text-gray-900 cursor-pointer transition-colors">
                Terms of Service
              </span>
              <span className="hover:text-gray-900 cursor-pointer transition-colors">
                Help Center
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>;
}
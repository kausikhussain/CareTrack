"use client"

import { motion } from "framer-motion"
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar, Legend } from "recharts"
import { Flame, Brain, HeartPulse, Trophy } from "lucide-react"

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"

const lineData = [
  { day: "Mon", adherence: 75, expected: 100 },
  { day: "Tue", adherence: 88, expected: 100 },
  { day: "Wed", adherence: 65, expected: 100 },
  { day: "Thu", adherence: 90, expected: 100 },
  { day: "Fri", adherence: 100, expected: 100 },
  { day: "Sat", adherence: 95, expected: 100 },
  { day: "Sun", adherence: 100, expected: 100 },
]

const radialData = [
  { name: 'Missed', value: 8, fill: '#ef4444' }, // red-500
  { name: 'Late', value: 12, fill: '#eab308' },  // yellow-500
  { name: 'Taken', value: 80, fill: '#2563eb' }, // blue-600
]

const staggerContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

const itemVariant = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300 } }
}

export default function AnalyticsPage() {
  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={staggerContainer}
      className="flex-1 space-y-8"
    >
      <motion.div variants={itemVariant} className="flex items-center justify-between relative z-10">
        <div>
          <h2 className="text-4xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-cyan-500 pb-1">
            CareTrack Health Analytics
          </h2>
          <p className="text-muted-foreground mt-1 text-lg">Your medical timeline, gamified and analyzed.</p>
        </div>
      </motion.div>

      <motion.div variants={itemVariant} className="grid gap-6 md:grid-cols-4">
        {[
          { title: "Current Streak", val: "14 Days", icon: Flame, color: "text-orange-500", bg: "bg-orange-100 dark:bg-orange-950/40" },
          { title: "Health Score", val: "92/100", icon: Trophy, color: "text-yellow-500", bg: "bg-yellow-100 dark:bg-yellow-950/40" },
          { title: "AI Insights", val: "2 Generated", icon: Brain, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-950/40" },
          { title: "Avg BPM", val: "72 bpm", icon: HeartPulse, color: "text-rose-500", bg: "bg-rose-100 dark:bg-rose-950/40" },
        ].map((stat, i) => (
          <motion.div whileHover={{ scale: 1.03, y: -5 }} transition={{ type: 'spring' }} key={i}>
            <Card className="glass-panel overflow-hidden relative group border-t-4" style={{ borderTopColor: 'var(--blue-500)' }}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent dark:from-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`h-14 w-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-inner`}>
                  <stat.icon size={28} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide">{stat.title}</p>
                  <p className="text-3xl font-bold tracking-tight mt-1">{stat.val}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <div className="grid gap-6 md:grid-cols-3 z-10 relative">
        <motion.div variants={itemVariant} className="md:col-span-2">
          <Card className="glass-panel h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle>Adherence Tracking</CardTitle>
              <CardDescription>Your medication consistency over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 min-h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={lineData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorAdherence" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tickFormatter={str => str.substring(0,3)} />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                  />
                  <Area type="monotone" dataKey="adherence" stroke="#2563eb" strokeWidth={4} fillOpacity={1} fill="url(#colorAdherence)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariant}>
          <Card className="glass-panel h-[400px] flex flex-col">
            <CardHeader>
              <CardTitle>Health Score Profile</CardTitle>
              <CardDescription>Overall breakdown algorithm</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex justify-center items-center">
              <ResponsiveContainer width="100%" height={250}>
                <RadialBarChart 
                  cx="50%" cy="50%" innerRadius="30%" outerRadius="100%" 
                  barSize={15} data={radialData} startAngle={90} endAngle={-270}
                >
                  <RadialBar background dataKey="value" cornerRadius={10} />
                  <Legend iconSize={10} layout="horizontal" verticalAlign="bottom" wrapperStyle={{ bottom: -20 }} />
                  <Tooltip cursor={{ fill: 'transparent' }} />
                </RadialBarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  )
}

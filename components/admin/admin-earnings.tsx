"use client"

import { Card } from "@/components/ui/card"
import { motion } from "framer-motion"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts"
import { TrendingUp, Users, DollarSign, Package } from "lucide-react"

const data = [
  { name: "Mon", revenue: 45000, orders: 12 },
  { name: "Tue", revenue: 52000, orders: 15 },
  { name: "Wed", revenue: 38000, orders: 8 },
  { name: "Thu", revenue: 65000, orders: 20 },
  { name: "Fri", revenue: 59000, orders: 18 },
  { name: "Sat", revenue: 82000, orders: 25 },
  { name: "Sun", revenue: 74000, orders: 22 },
]

export default function AdminEarnings() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <StatCard 
          icon={<DollarSign className="text-blue-500" />} 
          label="Total Revenue" 
          value="₹4,15,000" 
          trend="+12.5%" 
        />
        <StatCard 
          icon={<TrendingUp className="text-emerald-500" />} 
          label="Conversion Rate" 
          value="3.2%" 
          trend="+0.4%" 
        />
        <StatCard 
          icon={<Users className="text-purple-500" />} 
          label="New Customers" 
          value="124" 
          trend="+18%" 
        />
        <StatCard 
          icon={<Package className="text-orange-500" />} 
          label="Orders Fulfilled" 
          value="89" 
          trend="+5%" 
        />
      </div>

      {/* Revenue Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 p-8 border-none shadow-sm rounded-[32px] overflow-hidden bg-white">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-black">Revenue Performance</h3>
              <p className="text-sm text-zinc-500">Weekly breakdown of earnings</p>
            </div>
            <select className="bg-zinc-50 border-none rounded-xl px-4 py-2 text-sm font-bold outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: "#94a3b8", fontSize: 12, fontWeight: 600 }}
                  tickFormatter={(val) => `₹${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: "#fff", borderRadius: "16px", border: "none", boxShadow: "0 10px 30px rgba(0,0,0,0.1)" }}
                  itemStyle={{ fontWeight: 800 }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-8 border-none shadow-sm rounded-[32px] bg-zinc-900 text-white">
          <h3 className="text-xl font-black mb-6">Top Categories</h3>
          <div className="space-y-6">
            <CategoryItem label="GPUs" progress={75} color="bg-blue-500" />
            <CategoryItem label="CPUs" progress={60} color="bg-purple-500" />
            <CategoryItem label="RAM" progress={45} color="bg-emerald-500" />
            <CategoryItem label="Storage" progress={30} color="bg-orange-500" />
          </div>
          
          <div className="mt-10 p-6 bg-white/5 rounded-2xl border border-white/10">
            <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-2">Pro Tip</p>
            <p className="text-sm font-medium leading-relaxed">
              Your GPU stock is low. Replenish now to capture the weekend demand spike.
            </p>
          </div>
        </Card>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value, trend }: { icon: React.ReactNode, label: string, value: string, trend: string }) {
  return (
    <Card className="p-6 border-none shadow-sm rounded-3xl bg-white group hover:shadow-xl transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="w-12 h-12 rounded-2xl bg-zinc-50 flex items-center justify-center group-hover:scale-110 transition-transform">
          {icon}
        </div>
        <span className={`text-xs font-black px-2 py-1 rounded-lg ${trend.startsWith('+') ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
          {trend}
        </span>
      </div>
      <p className="text-sm font-bold text-zinc-500 uppercase tracking-wider">{label}</p>
      <h4 className="text-2xl font-black mt-1 text-zinc-900">{value}</h4>
    </Card>
  )
}

function CategoryItem({ label, progress, color }: { label: string, progress: number, color: string }) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-bold">
        <span>{label}</span>
        <span className="opacity-50">{progress}%</span>
      </div>
      <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, delay: 0.5 }}
          className={`h-full ${color}`} 
        />
      </div>
    </div>
  )
}

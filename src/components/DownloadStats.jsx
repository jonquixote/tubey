import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'

const DownloadStats = ({ className }) => {
  const data = [
    { time: '00:00', downloads: 12, bandwidth: 45 },
    { time: '04:00', downloads: 8, bandwidth: 32 },
    { time: '08:00', downloads: 25, bandwidth: 78 },
    { time: '12:00', downloads: 35, bandwidth: 95 },
    { time: '16:00', downloads: 28, bandwidth: 82 },
    { time: '20:00', downloads: 42, bandwidth: 120 },
    { time: '24:00', downloads: 18, bandwidth: 55 }
  ]

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: {entry.value} {entry.name === 'downloads' ? 'files' : 'MB/s'}
            </p>
          ))}
        </div>
      )
    }
    return null
  }

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="downloadGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="bandwidthGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#ff006e" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#ff006e" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
          <XAxis 
            dataKey="time" 
            stroke="#a1a1aa" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#a1a1aa" 
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="downloads"
            stroke="#00d4ff"
            strokeWidth={2}
            fill="url(#downloadGradient)"
            name="Downloads"
          />
          <Area
            type="monotone"
            dataKey="bandwidth"
            stroke="#ff006e"
            strokeWidth={2}
            fill="url(#bandwidthGradient)"
            name="Bandwidth"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default DownloadStats


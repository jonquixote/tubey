import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

const StorageChart = ({ data, className }) => {
  const COLORS = {
    videos: '#00d4ff',
    thumbnails: '#ff006e',
    metadata: '#8b5cf6',
    free: '#27272a'
  }

  const chartData = [
    { name: 'Videos', value: data.videos, color: COLORS.videos },
    { name: 'Thumbnails', value: data.thumbnails, color: COLORS.thumbnails },
    { name: 'Metadata', value: data.metadata, color: COLORS.metadata },
    { name: 'Free Space', value: data.free, color: COLORS.free }
  ]

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0]
      return (
        <div className="bg-card border border-border rounded-lg p-3 shadow-lg">
          <p className="text-sm font-medium">{data.name}</p>
          <p className="text-xs text-muted-foreground">
            {data.value}GB ({((data.value / 4500) * 100).toFixed(1)}%)
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={40}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}

export default StorageChart


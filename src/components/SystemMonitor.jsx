import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { 
  Activity,
  AlertTriangle,
  CheckCircle,
  Clock,
  Cpu,
  HardDrive,
  MemoryStick,
  Network,
  Thermometer,
  Zap,
  Bell,
  BellOff,
  RefreshCw,
  Settings,
  TrendingUp,
  TrendingDown,
  Wifi,
  WifiOff,
  Database,
  Server,
  Shield,
  Eye,
  EyeOff,
  X,
  Info,
  AlertCircle
} from 'lucide-react'

const SystemMonitor = () => {
  const [systemMetrics, setSystemMetrics] = useState({
    cpu: { usage: 45, temperature: 62, cores: 8 },
    memory: { used: 6.2, total: 16, usage: 39 },
    disk: { used: 2.3, total: 4.5, usage: 51 },
    network: { download: 2.3, upload: 0.8, latency: 12 },
    uptime: '15d 7h 23m',
    processes: 247,
    connections: 12
  })

  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: 'warning',
      title: 'High CPU Usage',
      message: 'CPU usage has been above 80% for the last 10 minutes',
      timestamp: '2024-01-15 14:35:00',
      acknowledged: false,
      category: 'performance',
      severity: 'medium'
    },
    {
      id: 2,
      type: 'error',
      title: 'Download Failed',
      message: 'Failed to download "React Tutorial" - Network timeout',
      timestamp: '2024-01-15 14:30:15',
      acknowledged: false,
      category: 'download',
      severity: 'high'
    },
    {
      id: 3,
      type: 'info',
      title: 'Storage Cleanup',
      message: 'Automatic cleanup removed 2.3GB of old files',
      timestamp: '2024-01-15 14:25:30',
      acknowledged: true,
      category: 'storage',
      severity: 'low'
    },
    {
      id: 4,
      type: 'warning',
      title: 'API Rate Limit',
      message: 'YouTube API approaching rate limit (85% used)',
      timestamp: '2024-01-15 14:20:45',
      acknowledged: false,
      category: 'api',
      severity: 'medium'
    },
    {
      id: 5,
      type: 'success',
      title: 'Backup Completed',
      message: 'Daily backup completed successfully (1,247 files)',
      timestamp: '2024-01-15 14:15:00',
      acknowledged: true,
      category: 'backup',
      severity: 'low'
    }
  ])

  const [services, setServices] = useState([
    { name: 'yt-dlp Engine', status: 'running', uptime: '15d 7h', cpu: 12, memory: 245 },
    { name: 'Web Server', status: 'running', uptime: '15d 7h', cpu: 3, memory: 89 },
    { name: 'Database', status: 'running', uptime: '15d 7h', cpu: 5, memory: 156 },
    { name: 'Webhook Handler', status: 'running', uptime: '15d 7h', cpu: 1, memory: 34 },
    { name: 'File Monitor', status: 'running', uptime: '15d 7h', cpu: 2, memory: 67 },
    { name: 'Backup Service', status: 'stopped', uptime: '0m', cpu: 0, memory: 0 }
  ])

  const [performanceData, setPerformanceData] = useState([
    { time: '14:00', cpu: 35, memory: 42, disk: 15, network: 1.2 },
    { time: '14:05', cpu: 42, memory: 45, disk: 18, network: 2.1 },
    { time: '14:10', cpu: 38, memory: 43, disk: 22, network: 1.8 },
    { time: '14:15', cpu: 45, memory: 47, disk: 25, network: 2.5 },
    { time: '14:20', cpu: 52, memory: 49, disk: 28, network: 3.2 },
    { time: '14:25', cpu: 48, memory: 46, disk: 24, network: 2.8 },
    { time: '14:30', cpu: 45, memory: 44, disk: 20, network: 2.3 }
  ])

  const [alertSettings, setAlertSettings] = useState({
    enabled: true,
    cpuThreshold: 80,
    memoryThreshold: 85,
    diskThreshold: 90,
    networkThreshold: 100,
    emailNotifications: true,
    soundNotifications: false,
    autoAcknowledge: false
  })

  const [selectedAlert, setSelectedAlert] = useState(null)
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterSeverity, setFilterSeverity] = useState('all')

  const filteredAlerts = alerts.filter(alert => {
    const matchesCategory = filterCategory === 'all' || alert.category === filterCategory
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity
    return matchesCategory && matchesSeverity
  })

  const acknowledgeAlert = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, acknowledged: true } : alert
    ))
  }

  const dismissAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id))
  }

  const getAlertIcon = (type) => {
    switch (type) {
      case 'error': return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'success': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'info': return <Info className="w-4 h-4 text-blue-500" />
      default: return <Info className="w-4 h-4 text-gray-500" />
    }
  }

  const getServiceStatusIcon = (status) => {
    switch (status) {
      case 'running': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'stopped': return <AlertCircle className="w-4 h-4 text-red-500" />
      case 'warning': return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      default: return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getHealthStatus = () => {
    const { cpu, memory, disk } = systemMetrics
    const issues = []
    
    if (cpu.usage > 80) issues.push('High CPU usage')
    if (memory.usage > 85) issues.push('High memory usage')
    if (disk.usage > 90) issues.push('Low disk space')
    
    if (issues.length === 0) return { status: 'healthy', message: 'All systems operational' }
    if (issues.length === 1) return { status: 'warning', message: issues[0] }
    return { status: 'critical', message: `${issues.length} issues detected` }
  }

  const healthStatus = getHealthStatus()

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSystemMetrics(prev => ({
        ...prev,
        cpu: {
          ...prev.cpu,
          usage: Math.max(20, Math.min(90, prev.cpu.usage + (Math.random() - 0.5) * 10)),
          temperature: Math.max(45, Math.min(85, prev.cpu.temperature + (Math.random() - 0.5) * 5))
        },
        memory: {
          ...prev.memory,
          usage: Math.max(20, Math.min(95, prev.memory.usage + (Math.random() - 0.5) * 5))
        },
        network: {
          ...prev.network,
          download: Math.max(0, Math.min(10, prev.network.download + (Math.random() - 0.5) * 2)),
          upload: Math.max(0, Math.min(5, prev.network.upload + (Math.random() - 0.5) * 1))
        }
      }))

      // Add new performance data point
      setPerformanceData(prev => {
        const newData = [...prev.slice(1)]
        const now = new Date()
        newData.push({
          time: now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }),
          cpu: systemMetrics.cpu.usage,
          memory: systemMetrics.memory.usage,
          disk: systemMetrics.disk.usage,
          network: systemMetrics.network.download
        })
        return newData
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [systemMetrics.cpu.usage, systemMetrics.memory.usage, systemMetrics.disk.usage, systemMetrics.network.download])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">System Monitor</h2>
          <p className="text-muted-foreground">Real-time system health and performance monitoring</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant={
            healthStatus.status === 'healthy' ? 'default' :
            healthStatus.status === 'warning' ? 'secondary' : 'destructive'
          }>
            {healthStatus.status === 'healthy' && <CheckCircle className="w-4 h-4 mr-1" />}
            {healthStatus.status === 'warning' && <AlertTriangle className="w-4 h-4 mr-1" />}
            {healthStatus.status === 'critical' && <AlertCircle className="w-4 h-4 mr-1" />}
            {healthStatus.message}
          </Badge>
          <Button variant="outline" size="sm">
            <RefreshCw className="w-4 h-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="services">Services</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* System Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-sm">
                  <Cpu className="w-4 h-4" />
                  <span>CPU Usage</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{systemMetrics.cpu.usage}%</span>
                    <Badge variant={systemMetrics.cpu.usage > 80 ? 'destructive' : 'secondary'}>
                      {systemMetrics.cpu.cores} cores
                    </Badge>
                  </div>
                  <Progress value={systemMetrics.cpu.usage} className="h-2" />
                  <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>Temp: {systemMetrics.cpu.temperature}°C</span>
                    <span>{systemMetrics.cpu.usage > 50 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-sm">
                  <MemoryStick className="w-4 h-4" />
                  <span>Memory Usage</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{systemMetrics.memory.usage}%</span>
                    <Badge variant="secondary">
                      {systemMetrics.memory.used}GB / {systemMetrics.memory.total}GB
                    </Badge>
                  </div>
                  <Progress value={systemMetrics.memory.usage} className="h-2" />
                  <div className="text-sm text-muted-foreground">
                    Available: {(systemMetrics.memory.total - systemMetrics.memory.used).toFixed(1)}GB
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-sm">
                  <HardDrive className="w-4 h-4" />
                  <span>Disk Usage</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{systemMetrics.disk.usage}%</span>
                    <Badge variant={systemMetrics.disk.usage > 90 ? 'destructive' : 'secondary'}>
                      {systemMetrics.disk.used}TB / {systemMetrics.disk.total}TB
                    </Badge>
                  </div>
                  <Progress value={systemMetrics.disk.usage} className="h-2" />
                  <div className="text-sm text-muted-foreground">
                    Free: {(systemMetrics.disk.total - systemMetrics.disk.used).toFixed(1)}TB
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="flex items-center space-x-2 text-sm">
                  <Network className="w-4 h-4" />
                  <span>Network Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold">{systemMetrics.network.download}</span>
                    <span className="text-sm text-muted-foreground">MB/s</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-muted-foreground">↓ Down:</span>
                      <span className="ml-1 font-medium">{systemMetrics.network.download} MB/s</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">↑ Up:</span>
                      <span className="ml-1 font-medium">{systemMetrics.network.upload} MB/s</span>
                    </div>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Latency: {systemMetrics.network.latency}ms
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* System Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Clock className="w-5 h-5" />
                  <span>System Info</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Uptime:</span>
                  <span className="font-medium">{systemMetrics.uptime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Processes:</span>
                  <span className="font-medium">{systemMetrics.processes}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Connections:</span>
                  <span className="font-medium">{systemMetrics.connections}</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5" />
                  <span>Recent Alerts</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {alerts.slice(0, 3).map(alert => (
                    <div key={alert.id} className="flex items-center space-x-2 text-sm">
                      {getAlertIcon(alert.type)}
                      <span className="flex-1 truncate">{alert.title}</span>
                      {!alert.acknowledged && (
                        <Badge variant="outline" className="text-xs">New</Badge>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Server className="w-5 h-5" />
                  <span>Service Status</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {services.slice(0, 3).map(service => (
                    <div key={service.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        {getServiceStatusIcon(service.status)}
                        <span>{service.name}</span>
                      </div>
                      <Badge variant={service.status === 'running' ? 'default' : 'destructive'}>
                        {service.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Performance Tab */}
        <TabsContent value="performance" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance Trends</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={performanceData}>
                  <defs>
                    <linearGradient id="cpuGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00d4ff" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00d4ff" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="memoryGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ff006e" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ff006e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
                  <XAxis dataKey="time" stroke="#a1a1aa" fontSize={12} />
                  <YAxis stroke="#a1a1aa" fontSize={12} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#1a1a2e', 
                      border: '1px solid #27272a',
                      borderRadius: '8px'
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="cpu"
                    stroke="#00d4ff"
                    strokeWidth={2}
                    fill="url(#cpuGradient)"
                    name="CPU %"
                  />
                  <Area
                    type="monotone"
                    dataKey="memory"
                    stroke="#ff006e"
                    strokeWidth={2}
                    fill="url(#memoryGradient)"
                    name="Memory %"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alerts Tab */}
        <TabsContent value="alerts" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>System Alerts</CardTitle>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4 mr-2" />
                    Alert Settings
                  </Button>
                  <Button variant="outline" size="sm">
                    {alertSettings.enabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredAlerts.map(alert => (
                  <div key={alert.id} className={`border rounded-lg p-4 ${
                    alert.acknowledged ? 'border-border bg-secondary/20' : 'border-border bg-card'
                  }`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1">
                          <h4 className="font-medium">{alert.title}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{alert.message}</p>
                          <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
                            <span>{new Date(alert.timestamp).toLocaleString()}</span>
                            <Badge variant="outline" className="text-xs">
                              {alert.category}
                            </Badge>
                            <Badge variant={
                              alert.severity === 'high' ? 'destructive' :
                              alert.severity === 'medium' ? 'secondary' : 'outline'
                            } className="text-xs">
                              {alert.severity}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {!alert.acknowledged && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => acknowledgeAlert(alert.id)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Acknowledge
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => dismissAlert(alert.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Services Tab */}
        <TabsContent value="services" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>System Services</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {services.map(service => (
                  <div key={service.name} className="border border-border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        {getServiceStatusIcon(service.status)}
                        <div>
                          <h4 className="font-medium">{service.name}</h4>
                          <p className="text-sm text-muted-foreground">Uptime: {service.uptime}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-right text-sm">
                          <div>CPU: {service.cpu}%</div>
                          <div className="text-muted-foreground">RAM: {service.memory}MB</div>
                        </div>
                        <Badge variant={service.status === 'running' ? 'default' : 'destructive'}>
                          {service.status}
                        </Badge>
                        <div className="flex items-center space-x-1">
                          {service.status === 'running' ? (
                            <Button variant="outline" size="sm">
                              <Square className="w-4 h-4 mr-1" />
                              Stop
                            </Button>
                          ) : (
                            <Button variant="outline" size="sm">
                              <Play className="w-4 h-4 mr-1" />
                              Start
                            </Button>
                          )}
                          <Button variant="ghost" size="sm">
                            <RefreshCw className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default SystemMonitor


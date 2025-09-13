import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Play, 
  Zap, 
  Terminal, 
  Server, 
  Download, 
  HardDrive, 
  Activity,
  Youtube,
  Webhook,
  Database,
  CheckCircle,
  Clock,
  AlertCircle,
  Settings as SettingsIcon,
  BarChart3,
  Pause,
  SkipForward,
  Trash2,
  RefreshCw,
  Maximize2,
  List,
  Monitor,
  Bell,
  Users,
  Folder
} from 'lucide-react'
import StorageChart from './components/StorageChart.jsx'
import DownloadStats from './components/DownloadStats.jsx'
import WorkflowStatus from './components/WorkflowStatus.jsx'
import Settings from './components/Settings.jsx'
import PlaylistManager from './components/PlaylistManager.jsx'
import DownloadManager from './components/DownloadManager.jsx'
import SystemMonitor from './components/SystemMonitor.jsx'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [showSettings, setShowSettings] = useState(false)
  const [settings, setSettings] = useState({
    appName: 'TubeArchivist',
    theme: 'dark',
    maxConcurrentDownloads: 3,
    downloadQuality: '1080p',
    enableNotifications: true,
    autoStart: true
  })

  const [downloadQueue, setDownloadQueue] = useState([
    { id: 1, title: 'Advanced React Patterns Tutorial', progress: 75, status: 'downloading', speed: '2.3 MB/s', eta: '2m 15s' },
    { id: 2, title: 'Node.js Best Practices 2024', progress: 100, status: 'completed', speed: '0 MB/s', eta: 'Complete' },
    { id: 3, title: 'Docker Containerization Guide', progress: 45, status: 'downloading', speed: '1.8 MB/s', eta: '5m 42s' },
    { id: 4, title: 'TypeScript Deep Dive', progress: 0, status: 'queued', speed: '0 MB/s', eta: 'Pending' }
  ])

  const [storageData, setStorageData] = useState({
    videos: 2300,
    thumbnails: 150,
    metadata: 50,
    free: 2000
  })

  const [systemStats, setSystemStats] = useState({
    uptime: '15d 7h 23m',
    totalDownloads: 1247,
    activeChannels: 89,
    queueSize: 4,
    bandwidth: '4.1 MB/s',
    cpuUsage: 45,
    memoryUsage: 68,
    diskUsage: 51
  })

  const [logs, setLogs] = useState([
    { id: 1, message: 'Download successful: Advanced React Patterns Tutorial.mp4', time: '14:32:15', type: 'success' },
    { id: 2, message: 'New video detected in playlist: Web Development', time: '14:31:42', type: 'info' },
    { id: 3, message: 'yt-dlp engine started processing queue', time: '14:30:58', type: 'info' },
    { id: 4, message: 'Webhook triggered: New video available', time: '14:30:45', type: 'info' },
    { id: 5, message: 'Storage check: 2.1TB available', time: '14:30:12', type: 'success' },
    { id: 6, message: 'Channel subscription updated: Tech Talks', time: '14:29:33', type: 'info' },
    { id: 7, message: 'Metadata extraction completed', time: '14:28:55', type: 'success' }
  ])

  const [isWorkflowRunning, setIsWorkflowRunning] = useState(true)
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Download Complete', message: 'React Tutorial finished downloading', type: 'success', time: '2m ago' },
    { id: 2, title: 'High CPU Usage', message: 'CPU usage above 80% for 10 minutes', type: 'warning', time: '5m ago' },
    { id: 3, title: 'New Videos Found', message: '3 new videos in Web Development playlist', type: 'info', time: '10m ago' }
  ])

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setDownloadQueue(prev => prev.map(item => {
        if (item.status === 'downloading' && item.progress < 100) {
          const newProgress = Math.min(item.progress + Math.random() * 3, 100)
          return { 
            ...item, 
            progress: newProgress,
            status: newProgress >= 100 ? 'completed' : 'downloading'
          }
        }
        return item
      }))

      // Update system stats
      setSystemStats(prev => ({
        ...prev,
        cpuUsage: Math.max(20, Math.min(90, prev.cpuUsage + (Math.random() - 0.5) * 10)),
        bandwidth: `${(Math.random() * 5 + 1).toFixed(1)} MB/s`
      }))

      // Add new log entries occasionally
      if (Math.random() < 0.2) {
        const newLog = {
          id: Date.now(),
          message: `System check: All services operational`,
          time: new Date().toLocaleTimeString(),
          type: 'info'
        }
        setLogs(prev => [newLog, ...prev.slice(0, 9)])
      }
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const WorkflowNode = ({ icon: Icon, label, className, glowColor = 'neon-glow', isActive = true }) => (
    <div className={`relative ${className}`}>
      <div className={`bg-card border border-border rounded-lg p-6 ${glowColor} node-glow cursor-pointer transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-50'}`}>
        <div className="flex flex-col items-center space-y-2">
          <Icon className={`w-8 h-8 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
          <span className="text-sm font-medium text-center">{label}</span>
        </div>
        {isActive && (
          <div className="absolute top-2 right-2 w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        )}
      </div>
    </div>
  )

  const WorkflowLine = ({ className, isActive = true }) => (
    <div className={`${isActive ? 'workflow-line' : 'bg-border h-0.5'} ${className}`}></div>
  )

  const handleQueueAction = (id, action) => {
    setDownloadQueue(prev => prev.map(item => {
      if (item.id === id) {
        switch (action) {
          case 'pause':
            return { ...item, status: item.status === 'downloading' ? 'paused' : 'downloading' }
          case 'skip':
            return { ...item, status: 'skipped' }
          case 'remove':
            return null
          default:
            return item
        }
      }
      return item
    }).filter(Boolean))
  }

  const toggleWorkflow = () => {
    setIsWorkflowRunning(!isWorkflowRunning)
  }

  const handleSaveSettings = (newSettings) => {
    setSettings(newSettings)
    // Here you would typically save to backend/localStorage
    console.log('Settings saved:', newSettings)
  }

  const renderMainContent = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-12 gap-6">
            {/* Download Queue */}
            <div className="col-span-4">
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Download className="w-5 h-5 text-primary" />
                      <span>Download Queue</span>
                    </div>
                    <Badge variant="secondary">{downloadQueue.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {downloadQueue.slice(0, 4).map((item) => (
                    <div key={item.id} className="space-y-3 p-3 bg-secondary/30 rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium truncate flex-1 mr-2">
                          {item.title}
                        </span>
                        <div className="flex items-center space-x-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleQueueAction(item.id, 'pause')}
                            className="h-6 w-6 p-0"
                          >
                            {item.status === 'downloading' ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleQueueAction(item.id, 'remove')}
                            className="h-6 w-6 p-0 text-destructive"
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="relative">
                        <Progress value={item.progress} className="h-2" />
                        {item.status === 'downloading' && (
                          <div className="progress-bar absolute top-0 left-0 h-2 rounded" 
                               style={{ width: `${item.progress}%` }}></div>
                        )}
                      </div>
                      
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{item.progress}% • {item.speed}</span>
                        <span>{item.eta}</span>
                      </div>
                      
                      <Badge variant={
                        item.status === 'completed' ? 'default' : 
                        item.status === 'downloading' ? 'secondary' : 
                        item.status === 'paused' ? 'outline' : 'outline'
                      } className="text-xs">
                        {item.status === 'completed' && <CheckCircle className="w-3 h-3 mr-1" />}
                        {item.status === 'downloading' && <Activity className="w-3 h-3 mr-1" />}
                        {item.status === 'queued' && <Clock className="w-3 h-3 mr-1" />}
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    onClick={() => setCurrentView('downloads')}
                  >
                    <List className="w-4 h-4 mr-2" />
                    View All Downloads
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Central Workflow */}
            <div className="col-span-5">
              <Card className="bg-card border-border h-full">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Activity className="w-5 h-5 text-primary" />
                      <span>Automation Pipeline</span>
                    </div>
                    <Badge variant={isWorkflowRunning ? "default" : "secondary"}>
                      {isWorkflowRunning ? 'Running' : 'Paused'}
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="relative h-80 flex items-center justify-center">
                    <div className="flex items-center space-x-12">
                      {/* YouTube Playlist Trigger */}
                      <div className="relative">
                        <WorkflowNode 
                          icon={Youtube} 
                          label="YouTube Playlist" 
                          className="relative"
                          isActive={isWorkflowRunning}
                        />
                        <div className="absolute -top-2 -right-2 bg-accent rounded-full p-1 neon-glow-magenta">
                          <Zap className="w-3 h-3 text-accent-foreground" />
                        </div>
                        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                          <Badge variant="outline" className="text-xs">
                            New Video Trigger
                          </Badge>
                        </div>
                      </div>

                      {/* Connection Line 1 */}
                      <WorkflowLine className="w-16" isActive={isWorkflowRunning} />

                      {/* yt-dlp Engine */}
                      <div className="relative">
                        <WorkflowNode 
                          icon={Terminal} 
                          label="yt-dlp Engine" 
                          className="terminal-glow"
                          isActive={isWorkflowRunning}
                        />
                        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                          <Badge variant="secondary" className="text-xs">
                            {isWorkflowRunning ? 'Processing' : 'Idle'}
                          </Badge>
                        </div>
                      </div>

                      {/* Connection Line 2 */}
                      <WorkflowLine className="w-16" isActive={isWorkflowRunning} />

                      {/* NAS Destination */}
                      <div className="relative">
                        <WorkflowNode 
                          icon={Server} 
                          label="My NAS" 
                          className={isWorkflowRunning ? "server-pulse" : ""}
                          isActive={isWorkflowRunning}
                        />
                        <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2">
                          <Badge variant="default" className="text-xs">
                            Storage Ready
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Status indicators */}
                    <div className="absolute top-4 right-4 flex items-center space-x-2">
                      <div className={`w-3 h-3 rounded-full ${isWorkflowRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                      <span className="text-xs text-muted-foreground">
                        {isWorkflowRunning ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Storage & System Stats */}
            <div className="col-span-3 space-y-6">
              {/* Storage Gauge */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <HardDrive className="w-5 h-5 text-primary" />
                    <span>Storage</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <StorageChart data={storageData} />
                  <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                    <div className="bg-secondary rounded p-2">
                      <div className="text-primary font-medium">Videos</div>
                      <div className="text-muted-foreground">1,247 files</div>
                    </div>
                    <div className="bg-secondary rounded p-2">
                      <div className="text-accent font-medium">Channels</div>
                      <div className="text-muted-foreground">89 active</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* System Stats */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <BarChart3 className="w-5 h-5 text-primary" />
                      <span>System Stats</span>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setCurrentView('monitor')}
                    >
                      <Maximize2 className="w-4 h-4" />
                    </Button>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">CPU Usage</span>
                    <span className="text-sm font-medium">{systemStats.cpuUsage}%</span>
                  </div>
                  <Progress value={systemStats.cpuUsage} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Memory</span>
                    <span className="text-sm font-medium">{systemStats.memoryUsage}%</span>
                  </div>
                  <Progress value={systemStats.memoryUsage} className="h-2" />
                  
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Uptime</span>
                    <span className="text-sm font-medium">{systemStats.uptime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Bandwidth</span>
                    <span className="text-sm font-medium text-primary">{systemStats.bandwidth}</span>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="bg-card border-border">
                <CardHeader>
                  <CardTitle className="text-sm">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => setCurrentView('playlists')}
                  >
                    <Youtube className="w-4 h-4 mr-2" />
                    Manage Playlists
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => setCurrentView('downloads')}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download Manager
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start"
                    onClick={() => setCurrentView('monitor')}
                  >
                    <Monitor className="w-4 h-4 mr-2" />
                    System Monitor
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        )

      case 'playlists':
        return <PlaylistManager />

      case 'downloads':
        return <DownloadManager />

      case 'monitor':
        return <SystemMonitor />

      case 'workflow':
        return <WorkflowStatus />

      case 'analytics':
        return (
          <div className="grid grid-cols-2 gap-6">
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Download Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <DownloadStats />
              </CardContent>
            </Card>
            <Card className="bg-card border-border">
              <CardHeader>
                <CardTitle>Storage Usage Over Time</CardTitle>
              </CardHeader>
              <CardContent>
                <StorageChart data={storageData} />
              </CardContent>
            </Card>
          </div>
        )

      case 'activity':
        return (
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <span>Activity Log</span>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Refresh
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {logs.map((log) => (
                  <div key={log.id} className="flex items-start space-x-3 p-3 bg-secondary/30 rounded-lg hover:bg-secondary/50 transition-colors">
                    <div className="flex-shrink-0 mt-1">
                      {log.type === 'success' && <CheckCircle className="w-4 h-4 text-green-500" />}
                      {log.type === 'info' && <Activity className="w-4 h-4 text-blue-500" />}
                      {log.type === 'error' && <AlertCircle className="w-4 h-4 text-red-500" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{log.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )

      default:
        return <div>View not found</div>
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center neon-glow">
              <Play className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {settings.appName}
              </h1>
              <p className="text-muted-foreground">Media Automation Dashboard</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <div className="relative">
              <Button variant="outline" size="icon">
                <Bell className="w-4 h-4" />
                {notifications.filter(n => !n.read).length > 0 && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs flex items-center justify-center text-white">
                    {notifications.filter(n => !n.read).length}
                  </div>
                )}
              </Button>
            </div>

            {/* Workflow Control */}
            <Button
              variant={isWorkflowRunning ? "destructive" : "default"}
              onClick={toggleWorkflow}
              className="flex items-center space-x-2"
            >
              {isWorkflowRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isWorkflowRunning ? 'Pause' : 'Start'} Workflow</span>
            </Button>

            {/* Settings */}
            <Button variant="outline" size="icon" onClick={() => setShowSettings(true)}>
              <SettingsIcon className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mb-6">
        <Tabs value={currentView} onValueChange={setCurrentView} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-card">
            <TabsTrigger value="dashboard" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Dashboard</span>
            </TabsTrigger>
            <TabsTrigger value="playlists" className="flex items-center space-x-2">
              <Youtube className="w-4 h-4" />
              <span>Playlists</span>
            </TabsTrigger>
            <TabsTrigger value="downloads" className="flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Downloads</span>
            </TabsTrigger>
            <TabsTrigger value="monitor" className="flex items-center space-x-2">
              <Monitor className="w-4 h-4" />
              <span>Monitor</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <Activity className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="activity" className="flex items-center space-x-2">
              <Folder className="w-4 h-4" />
              <span>Activity</span>
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Main Content */}
      <div className="mb-8">
        {renderMainContent()}
      </div>

      {/* Bottom Status Bar */}
      <div className="bg-card border border-border rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className={`w-2 h-2 rounded-full ${isWorkflowRunning ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
              <span className="text-sm">System {isWorkflowRunning ? 'Online' : 'Paused'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-primary" />
              <span className="text-sm">Database: Connected</span>
            </div>
            <div className="flex items-center space-x-2">
              <Webhook className="w-4 h-4 text-accent" />
              <span className="text-sm">Webhooks: {isWorkflowRunning ? 'Active' : 'Inactive'}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-blue-500" />
              <span className="text-sm">Playlists: {systemStats.activeChannels} active</span>
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>CPU: {systemStats.cpuUsage}%</span>
            <span>Memory: {systemStats.memoryUsage}%</span>
            <span>Last sync: {isWorkflowRunning ? '30 seconds ago' : 'Paused'}</span>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <Settings 
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onSave={handleSaveSettings}
      />
    </div>
  )
}

export default App


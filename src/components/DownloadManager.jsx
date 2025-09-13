import React, { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { 
  Download,
  Pause,
  Play,
  Square,
  SkipForward,
  Trash2,
  RefreshCw,
  Plus,
  Search,
  Filter,
  CheckCircle,
  AlertCircle,
  Clock,
  Activity,
  FileVideo,
  HardDrive,
  Zap,
  Settings,
  MoreHorizontal,
  ArrowUp,
  ArrowDown,
  Calendar,
  Timer,
  Wifi,
  WifiOff
} from 'lucide-react'

const DownloadManager = () => {
  const [downloads, setDownloads] = useState([
    {
      id: 1,
      title: 'Advanced React Patterns Tutorial - Complete Guide',
      channel: 'Tech Academy',
      url: 'https://www.youtube.com/watch?v=abc123',
      status: 'downloading',
      progress: 75,
      speed: '2.3 MB/s',
      eta: '2m 15s',
      size: '245 MB',
      downloaded: '184 MB',
      quality: '1080p',
      format: 'mp4',
      addedAt: '2024-01-15 14:30:00',
      startedAt: '2024-01-15 14:32:15',
      priority: 'normal',
      retryCount: 0,
      playlist: 'Web Development Tutorials'
    },
    {
      id: 2,
      title: 'Node.js Best Practices 2024',
      channel: 'Backend Masters',
      url: 'https://www.youtube.com/watch?v=def456',
      status: 'completed',
      progress: 100,
      speed: '0 MB/s',
      eta: 'Complete',
      size: '189 MB',
      downloaded: '189 MB',
      quality: '1080p',
      format: 'mp4',
      addedAt: '2024-01-15 14:25:00',
      startedAt: '2024-01-15 14:25:30',
      completedAt: '2024-01-15 14:28:45',
      priority: 'high',
      retryCount: 0,
      playlist: 'Backend Development'
    },
    {
      id: 3,
      title: 'Docker Containerization Guide',
      channel: 'DevOps Pro',
      url: 'https://www.youtube.com/watch?v=ghi789',
      status: 'downloading',
      progress: 45,
      speed: '1.8 MB/s',
      eta: '5m 42s',
      size: '312 MB',
      downloaded: '140 MB',
      quality: '1080p',
      format: 'mp4',
      addedAt: '2024-01-15 14:20:00',
      startedAt: '2024-01-15 14:33:00',
      priority: 'normal',
      retryCount: 1,
      playlist: 'Docker Tutorials'
    },
    {
      id: 4,
      title: 'TypeScript Deep Dive',
      channel: 'Code Masters',
      url: 'https://www.youtube.com/watch?v=jkl012',
      status: 'queued',
      progress: 0,
      speed: '0 MB/s',
      eta: 'Pending',
      size: '278 MB',
      downloaded: '0 MB',
      quality: '1080p',
      format: 'mp4',
      addedAt: '2024-01-15 14:15:00',
      priority: 'low',
      retryCount: 0,
      playlist: 'TypeScript Mastery'
    },
    {
      id: 5,
      title: 'Python Machine Learning Basics',
      channel: 'AI Academy',
      url: 'https://www.youtube.com/watch?v=mno345',
      status: 'paused',
      progress: 23,
      speed: '0 MB/s',
      eta: 'Paused',
      size: '445 MB',
      downloaded: '102 MB',
      quality: '720p',
      format: 'mp4',
      addedAt: '2024-01-15 14:10:00',
      startedAt: '2024-01-15 14:30:00',
      priority: 'normal',
      retryCount: 0,
      playlist: 'Machine Learning'
    },
    {
      id: 6,
      title: 'CSS Grid Layout Masterclass',
      channel: 'Design Pro',
      url: 'https://www.youtube.com/watch?v=pqr678',
      status: 'failed',
      progress: 12,
      speed: '0 MB/s',
      eta: 'Failed',
      size: '156 MB',
      downloaded: '19 MB',
      quality: '1080p',
      format: 'mp4',
      addedAt: '2024-01-15 14:05:00',
      startedAt: '2024-01-15 14:25:00',
      priority: 'normal',
      retryCount: 3,
      playlist: 'CSS Mastery',
      error: 'Network timeout - video unavailable'
    }
  ])

  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterPriority, setFilterPriority] = useState('all')
  const [selectedDownloads, setSelectedDownloads] = useState([])
  const [showAddForm, setShowAddForm] = useState(false)
  const [newDownload, setNewDownload] = useState({
    url: '',
    quality: '1080p',
    format: 'mp4',
    priority: 'normal'
  })

  const [downloadSettings, setDownloadSettings] = useState({
    maxConcurrent: 3,
    speedLimit: 0, // 0 = unlimited
    retryAttempts: 3,
    retryDelay: 30,
    autoStart: true,
    enableNotifications: true
  })

  const filteredDownloads = downloads.filter(download => {
    const matchesSearch = download.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         download.channel.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || download.status === filterStatus
    const matchesPriority = filterPriority === 'all' || download.priority === filterPriority
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getStatusIcon = (status) => {
    switch (status) {
      case 'downloading': return <Activity className="w-4 h-4 text-blue-500 animate-pulse" />
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'paused': return <Pause className="w-4 h-4 text-yellow-500" />
      case 'queued': return <Clock className="w-4 h-4 text-gray-500" />
      case 'failed': return <AlertCircle className="w-4 h-4 text-red-500" />
      default: return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-500'
      case 'normal': return 'text-blue-500'
      case 'low': return 'text-gray-500'
      default: return 'text-gray-500'
    }
  }

  const handleDownloadAction = (id, action) => {
    setDownloads(downloads.map(download => {
      if (download.id === id) {
        switch (action) {
          case 'pause':
            return { ...download, status: 'paused', speed: '0 MB/s', eta: 'Paused' }
          case 'resume':
            return { ...download, status: 'downloading', speed: '1.5 MB/s', eta: '3m 20s' }
          case 'stop':
            return { ...download, status: 'stopped', speed: '0 MB/s', eta: 'Stopped' }
          case 'retry':
            return { 
              ...download, 
              status: 'downloading', 
              retryCount: download.retryCount + 1,
              speed: '1.2 MB/s',
              eta: '4m 15s'
            }
          case 'remove':
            return null
          default:
            return download
        }
      }
      return download
    }).filter(Boolean))
  }

  const handleBatchAction = (action) => {
    selectedDownloads.forEach(id => {
      handleDownloadAction(id, action)
    })
    setSelectedDownloads([])
  }

  const handleSelectDownload = (id) => {
    setSelectedDownloads(prev => 
      prev.includes(id) 
        ? prev.filter(downloadId => downloadId !== id)
        : [...prev, id]
    )
  }

  const handleSelectAll = () => {
    if (selectedDownloads.length === filteredDownloads.length) {
      setSelectedDownloads([])
    } else {
      setSelectedDownloads(filteredDownloads.map(d => d.id))
    }
  }

  const addDownload = () => {
    if (newDownload.url) {
      const download = {
        id: Date.now(),
        title: 'New Video Download',
        channel: 'Unknown Channel',
        url: newDownload.url,
        status: downloadSettings.autoStart ? 'downloading' : 'queued',
        progress: 0,
        speed: downloadSettings.autoStart ? '1.0 MB/s' : '0 MB/s',
        eta: downloadSettings.autoStart ? '5m 30s' : 'Queued',
        size: '200 MB',
        downloaded: '0 MB',
        quality: newDownload.quality,
        format: newDownload.format,
        addedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
        priority: newDownload.priority,
        retryCount: 0,
        playlist: 'Manual Downloads'
      }
      setDownloads([download, ...downloads])
      setNewDownload({
        url: '',
        quality: '1080p',
        format: 'mp4',
        priority: 'normal'
      })
      setShowAddForm(false)
    }
  }

  const changePriority = (id, newPriority) => {
    setDownloads(downloads.map(download => 
      download.id === id ? { ...download, priority: newPriority } : download
    ))
  }

  const moveInQueue = (id, direction) => {
    const currentIndex = downloads.findIndex(d => d.id === id)
    if (currentIndex === -1) return

    const newDownloads = [...downloads]
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1

    if (targetIndex >= 0 && targetIndex < downloads.length) {
      [newDownloads[currentIndex], newDownloads[targetIndex]] = 
      [newDownloads[targetIndex], newDownloads[currentIndex]]
      setDownloads(newDownloads)
    }
  }

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDownloads(prev => prev.map(download => {
        if (download.status === 'downloading' && download.progress < 100) {
          const newProgress = Math.min(download.progress + Math.random() * 2, 100)
          return {
            ...download,
            progress: newProgress,
            downloaded: `${Math.round((newProgress / 100) * parseInt(download.size))} MB`,
            status: newProgress >= 100 ? 'completed' : 'downloading',
            eta: newProgress >= 100 ? 'Complete' : `${Math.floor(Math.random() * 5) + 1}m ${Math.floor(Math.random() * 60)}s`
          }
        }
        return download
      }))
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const stats = {
    total: downloads.length,
    downloading: downloads.filter(d => d.status === 'downloading').length,
    completed: downloads.filter(d => d.status === 'completed').length,
    queued: downloads.filter(d => d.status === 'queued').length,
    failed: downloads.filter(d => d.status === 'failed').length,
    totalSize: downloads.reduce((acc, d) => acc + parseInt(d.size), 0),
    downloadedSize: downloads.reduce((acc, d) => acc + parseInt(d.downloaded), 0)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Download Manager</h2>
          <p className="text-muted-foreground">Manage and monitor your download queue</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setShowAddForm(true)}>
            <Plus className="w-4 h-4 mr-2" />
            Add Download
          </Button>
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-primary">{stats.total}</div>
            <div className="text-sm text-muted-foreground">Total</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-500">{stats.downloading}</div>
            <div className="text-sm text-muted-foreground">Downloading</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-500">{stats.completed}</div>
            <div className="text-sm text-muted-foreground">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-500">{stats.queued}</div>
            <div className="text-sm text-muted-foreground">Queued</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-500">{stats.failed}</div>
            <div className="text-sm text-muted-foreground">Failed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-accent">{(stats.downloadedSize / 1024).toFixed(1)}GB</div>
            <div className="text-sm text-muted-foreground">Downloaded</div>
          </CardContent>
        </Card>
      </div>

      {/* Add Download Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add New Download</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="url">Video URL</Label>
              <Input
                id="url"
                value={newDownload.url}
                onChange={(e) => setNewDownload({...newDownload, url: e.target.value})}
                placeholder="https://www.youtube.com/watch?v=..."
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <Label htmlFor="quality">Quality</Label>
                <Select value={newDownload.quality} onValueChange={(value) => setNewDownload({...newDownload, quality: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="4k">4K (2160p)</SelectItem>
                    <SelectItem value="1440p">1440p</SelectItem>
                    <SelectItem value="1080p">1080p</SelectItem>
                    <SelectItem value="720p">720p</SelectItem>
                    <SelectItem value="480p">480p</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="format">Format</Label>
                <Select value={newDownload.format} onValueChange={(value) => setNewDownload({...newDownload, format: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="mp4">MP4</SelectItem>
                    <SelectItem value="mkv">MKV</SelectItem>
                    <SelectItem value="webm">WebM</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="priority">Priority</Label>
                <Select value={newDownload.priority} onValueChange={(value) => setNewDownload({...newDownload, priority: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button onClick={addDownload}>Add Download</Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Filters and Controls */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search downloads..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="downloading">Downloading</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="queued">Queued</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterPriority} onValueChange={setFilterPriority}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priority</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            
            {selectedDownloads.length > 0 && (
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {selectedDownloads.length} selected
                </span>
                <Button variant="outline" size="sm" onClick={() => handleBatchAction('pause')}>
                  <Pause className="w-4 h-4 mr-1" />
                  Pause
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBatchAction('resume')}>
                  <Play className="w-4 h-4 mr-1" />
                  Resume
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleBatchAction('remove')}>
                  <Trash2 className="w-4 h-4 mr-1" />
                  Remove
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Downloads List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Download Queue</CardTitle>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={selectedDownloads.length === filteredDownloads.length && filteredDownloads.length > 0}
                onChange={handleSelectAll}
                className="rounded border-border"
              />
              <Label className="text-sm">Select All</Label>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDownloads.map((download) => (
              <div key={download.id} className="border border-border rounded-lg p-4 hover:bg-secondary/30 transition-colors">
                <div className="flex items-start space-x-4">
                  <input
                    type="checkbox"
                    checked={selectedDownloads.includes(download.id)}
                    onChange={() => handleSelectDownload(download.id)}
                    className="mt-1 rounded border-border"
                  />
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">{download.title}</h4>
                        <p className="text-sm text-muted-foreground">{download.channel} • {download.playlist}</p>
                      </div>
                      <div className="flex items-center space-x-2 ml-4">
                        <Badge variant="outline" className={getPriorityColor(download.priority)}>
                          {download.priority}
                        </Badge>
                        <Badge variant={
                          download.status === 'completed' ? 'default' :
                          download.status === 'downloading' ? 'secondary' :
                          download.status === 'failed' ? 'destructive' : 'outline'
                        }>
                          {getStatusIcon(download.status)}
                          <span className="ml-1">{download.status}</span>
                        </Badge>
                      </div>
                    </div>

                    <div className="mb-3">
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>{download.progress}% • {download.downloaded} / {download.size}</span>
                        <span>{download.speed} • {download.eta}</span>
                      </div>
                      <Progress value={download.progress} className="h-2" />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <span>{download.quality} • {download.format}</span>
                        <span>Added: {new Date(download.addedAt).toLocaleString()}</span>
                        {download.retryCount > 0 && (
                          <span>Retries: {download.retryCount}</span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => moveInQueue(download.id, 'up')}
                          className="h-8 w-8 p-0"
                        >
                          <ArrowUp className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => moveInQueue(download.id, 'down')}
                          className="h-8 w-8 p-0"
                        >
                          <ArrowDown className="w-4 h-4" />
                        </Button>
                        
                        {download.status === 'downloading' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadAction(download.id, 'pause')}
                            className="h-8 w-8 p-0"
                          >
                            <Pause className="w-4 h-4" />
                          </Button>
                        )}
                        
                        {(download.status === 'paused' || download.status === 'queued') && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadAction(download.id, 'resume')}
                            className="h-8 w-8 p-0"
                          >
                            <Play className="w-4 h-4" />
                          </Button>
                        )}
                        
                        {download.status === 'failed' && (
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDownloadAction(download.id, 'retry')}
                            className="h-8 w-8 p-0"
                          >
                            <RefreshCw className="w-4 h-4" />
                          </Button>
                        )}
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadAction(download.id, 'stop')}
                          className="h-8 w-8 p-0"
                        >
                          <Square className="w-4 h-4" />
                        </Button>
                        
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDownloadAction(download.id, 'remove')}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {download.error && (
                      <div className="mt-2 p-2 bg-destructive/10 border border-destructive/20 rounded text-sm text-destructive">
                        Error: {download.error}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredDownloads.length === 0 && (
            <div className="text-center py-12">
              <Download className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No downloads found</h3>
              <p className="text-muted-foreground mb-4">
                {searchTerm || filterStatus !== 'all' || filterPriority !== 'all'
                  ? 'No downloads match your current filters'
                  : 'Your download queue is empty'
                }
              </p>
              {!searchTerm && filterStatus === 'all' && filterPriority === 'all' && (
                <Button onClick={() => setShowAddForm(true)}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Your First Download
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

export default DownloadManager


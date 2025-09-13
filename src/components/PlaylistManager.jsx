import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { 
  Plus,
  Youtube,
  Edit,
  Trash2,
  Play,
  Pause,
  RefreshCw,
  ExternalLink,
  Calendar,
  Video,
  Users,
  CheckCircle,
  AlertCircle,
  Clock,
  Search,
  Filter,
  Download
} from 'lucide-react'

const PlaylistManager = () => {
  const [playlists, setPlaylists] = useState([
    {
      id: 1,
      name: 'Web Development Tutorials',
      url: 'https://www.youtube.com/playlist?list=PLWKjhJtqVAbnZtkAI25H_-jnxX-x-2Wd7',
      type: 'playlist',
      status: 'active',
      lastCheck: '2024-01-15 14:30:00',
      videoCount: 247,
      newVideos: 3,
      downloadedVideos: 244,
      quality: '1080p',
      autoDownload: true,
      channel: 'Tech Academy',
      description: 'Complete web development course covering HTML, CSS, JavaScript, and React'
    },
    {
      id: 2,
      name: 'React Advanced Patterns',
      url: 'https://www.youtube.com/playlist?list=PLWKjhJtqVAbnZtkAI25H_-jnxX-x-2Wd8',
      type: 'playlist',
      status: 'active',
      lastCheck: '2024-01-15 14:25:00',
      videoCount: 89,
      newVideos: 1,
      downloadedVideos: 88,
      quality: '1080p',
      autoDownload: true,
      channel: 'React Masters',
      description: 'Advanced React patterns and best practices for professional developers'
    },
    {
      id: 3,
      name: 'Traversy Media',
      url: 'https://www.youtube.com/@TraversyMedia',
      type: 'channel',
      status: 'active',
      lastCheck: '2024-01-15 14:20:00',
      videoCount: 1247,
      newVideos: 0,
      downloadedVideos: 1247,
      quality: '720p',
      autoDownload: false,
      channel: 'Traversy Media',
      description: 'Web development tutorials and programming content'
    },
    {
      id: 4,
      name: 'Docker Tutorials',
      url: 'https://www.youtube.com/playlist?list=PLWKjhJtqVAbnZtkAI25H_-jnxX-x-2Wd9',
      type: 'playlist',
      status: 'paused',
      lastCheck: '2024-01-14 10:15:00',
      videoCount: 45,
      newVideos: 2,
      downloadedVideos: 43,
      quality: '1080p',
      autoDownload: true,
      channel: 'DevOps Pro',
      description: 'Complete Docker containerization guide'
    }
  ])

  const [showAddForm, setShowAddForm] = useState(false)
  const [editingPlaylist, setEditingPlaylist] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterType, setFilterType] = useState('all')

  const [newPlaylist, setNewPlaylist] = useState({
    name: '',
    url: '',
    type: 'playlist',
    quality: '1080p',
    autoDownload: true,
    description: ''
  })

  const filteredPlaylists = playlists.filter(playlist => {
    const matchesSearch = playlist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         playlist.channel.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'all' || playlist.status === filterStatus
    const matchesType = filterType === 'all' || playlist.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const handleAddPlaylist = () => {
    if (newPlaylist.name && newPlaylist.url) {
      const playlist = {
        id: Date.now(),
        ...newPlaylist,
        status: 'active',
        lastCheck: new Date().toISOString().slice(0, 19).replace('T', ' '),
        videoCount: 0,
        newVideos: 0,
        downloadedVideos: 0,
        channel: newPlaylist.name // Simplified for demo
      }
      setPlaylists([...playlists, playlist])
      setNewPlaylist({
        name: '',
        url: '',
        type: 'playlist',
        quality: '1080p',
        autoDownload: true,
        description: ''
      })
      setShowAddForm(false)
    }
  }

  const handleEditPlaylist = (playlist) => {
    setEditingPlaylist(playlist)
    setNewPlaylist({
      name: playlist.name,
      url: playlist.url,
      type: playlist.type,
      quality: playlist.quality,
      autoDownload: playlist.autoDownload,
      description: playlist.description
    })
    setShowAddForm(true)
  }

  const handleUpdatePlaylist = () => {
    if (editingPlaylist && newPlaylist.name && newPlaylist.url) {
      setPlaylists(playlists.map(p => 
        p.id === editingPlaylist.id 
          ? { ...p, ...newPlaylist }
          : p
      ))
      setEditingPlaylist(null)
      setNewPlaylist({
        name: '',
        url: '',
        type: 'playlist',
        quality: '1080p',
        autoDownload: true,
        description: ''
      })
      setShowAddForm(false)
    }
  }

  const handleDeletePlaylist = (id) => {
    setPlaylists(playlists.filter(p => p.id !== id))
  }

  const togglePlaylistStatus = (id) => {
    setPlaylists(playlists.map(p => 
      p.id === id 
        ? { ...p, status: p.status === 'active' ? 'paused' : 'active' }
        : p
    ))
  }

  const refreshPlaylist = (id) => {
    setPlaylists(playlists.map(p => 
      p.id === id 
        ? { 
            ...p, 
            lastCheck: new Date().toISOString().slice(0, 19).replace('T', ' '),
            newVideos: Math.floor(Math.random() * 5) // Simulate new videos
          }
        : p
    ))
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-green-500" />
      case 'paused': return <Pause className="w-4 h-4 text-yellow-500" />
      case 'error': return <AlertCircle className="w-4 h-4 text-red-500" />
      default: return <Clock className="w-4 h-4 text-gray-500" />
    }
  }

  const getTypeIcon = (type) => {
    return type === 'channel' ? <Users className="w-4 h-4" /> : <Video className="w-4 h-4" />
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Playlist Manager</h2>
          <p className="text-muted-foreground">Manage YouTube playlists and channels for monitoring</p>
        </div>
        <Button onClick={() => setShowAddForm(true)} className="flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>Add Playlist</span>
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search playlists and channels..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <Select value={filterStatus} onValueChange={setFilterStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="paused">Paused</SelectItem>
                  <SelectItem value="error">Error</SelectItem>
                </SelectContent>
              </Select>
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="playlist">Playlists</SelectItem>
                  <SelectItem value="channel">Channels</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add/Edit Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle>{editingPlaylist ? 'Edit' : 'Add'} Playlist/Channel</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  value={newPlaylist.name}
                  onChange={(e) => setNewPlaylist({...newPlaylist, name: e.target.value})}
                  placeholder="Enter playlist/channel name"
                />
              </div>
              <div>
                <Label htmlFor="type">Type</Label>
                <Select value={newPlaylist.type} onValueChange={(value) => setNewPlaylist({...newPlaylist, type: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="playlist">Playlist</SelectItem>
                    <SelectItem value="channel">Channel</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="url">URL</Label>
              <Input
                id="url"
                value={newPlaylist.url}
                onChange={(e) => setNewPlaylist({...newPlaylist, url: e.target.value})}
                placeholder="https://www.youtube.com/playlist?list=... or https://www.youtube.com/@channel"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="quality">Download Quality</Label>
                <Select value={newPlaylist.quality} onValueChange={(value) => setNewPlaylist({...newPlaylist, quality: value})}>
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
              <div className="flex items-center space-x-2 pt-6">
                <Switch
                  id="autoDownload"
                  checked={newPlaylist.autoDownload}
                  onCheckedChange={(checked) => setNewPlaylist({...newPlaylist, autoDownload: checked})}
                />
                <Label htmlFor="autoDownload">Auto Download</Label>
              </div>
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={newPlaylist.description}
                onChange={(e) => setNewPlaylist({...newPlaylist, description: e.target.value})}
                placeholder="Optional description"
                rows={3}
              />
            </div>

            <div className="flex items-center space-x-2">
              <Button onClick={editingPlaylist ? handleUpdatePlaylist : handleAddPlaylist}>
                {editingPlaylist ? 'Update' : 'Add'} {newPlaylist.type}
              </Button>
              <Button 
                variant="outline" 
                onClick={() => {
                  setShowAddForm(false)
                  setEditingPlaylist(null)
                  setNewPlaylist({
                    name: '',
                    url: '',
                    type: 'playlist',
                    quality: '1080p',
                    autoDownload: true,
                    description: ''
                  })
                }}
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Playlists Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPlaylists.map((playlist) => (
          <Card key={playlist.id} className="bg-card border-border hover:bg-card/80 transition-colors">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center space-x-2">
                  {getTypeIcon(playlist.type)}
                  <div>
                    <CardTitle className="text-lg">{playlist.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{playlist.channel}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-1">
                  {getStatusIcon(playlist.status)}
                  <Badge variant={playlist.status === 'active' ? 'default' : 'secondary'}>
                    {playlist.status}
                  </Badge>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground line-clamp-2">
                {playlist.description}
              </p>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Total Videos:</span>
                  <div className="font-medium">{playlist.videoCount}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Downloaded:</span>
                  <div className="font-medium">{playlist.downloadedVideos}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">New Videos:</span>
                  <div className="font-medium text-primary">{playlist.newVideos}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Quality:</span>
                  <div className="font-medium">{playlist.quality}</div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Calendar className="w-3 h-3" />
                  <span>Last check: {new Date(playlist.lastCheck).toLocaleString()}</span>
                </div>
                {playlist.autoDownload && (
                  <Badge variant="outline" className="text-xs">
                    <Download className="w-3 h-3 mr-1" />
                    Auto
                  </Badge>
                )}
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => togglePlaylistStatus(playlist.id)}
                    className="h-8 w-8 p-0"
                  >
                    {playlist.status === 'active' ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => refreshPlaylist(playlist.id)}
                    className="h-8 w-8 p-0"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(playlist.url, '_blank')}
                    className="h-8 w-8 p-0"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditPlaylist(playlist)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDeletePlaylist(playlist.id)}
                    className="h-8 w-8 p-0 text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPlaylists.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <Youtube className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium mb-2">No playlists found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || filterStatus !== 'all' || filterType !== 'all' 
                ? 'No playlists match your current filters'
                : 'Get started by adding your first playlist or channel'
              }
            </p>
            {!searchTerm && filterStatus === 'all' && filterType === 'all' && (
              <Button onClick={() => setShowAddForm(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Playlist
              </Button>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default PlaylistManager


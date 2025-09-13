import React, { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Switch } from '@/components/ui/switch.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { 
  Settings as SettingsIcon,
  Download,
  HardDrive,
  Webhook,
  Youtube,
  Shield,
  Bell,
  Database,
  Network,
  Save,
  RefreshCw,
  TestTube,
  AlertTriangle,
  CheckCircle,
  X
} from 'lucide-react'

const Settings = ({ isOpen, onClose, onSave }) => {
  const [settings, setSettings] = useState({
    // General Settings
    appName: 'TubeArchivist',
    theme: 'dark',
    language: 'en',
    autoStart: true,
    enableNotifications: true,
    
    // Download Settings
    maxConcurrentDownloads: 3,
    downloadQuality: '1080p',
    downloadFormat: 'mp4',
    downloadPath: '/media/downloads',
    enableSubtitles: true,
    subtitleLanguages: ['en', 'es'],
    enableThumbnails: true,
    enableMetadata: true,
    retryAttempts: 3,
    
    // Storage Settings
    storageLocation: '/media/storage',
    maxStorageSize: 5000, // GB
    enableCompression: false,
    compressionQuality: 85,
    enableBackup: true,
    backupLocation: '/media/backup',
    cleanupOldFiles: true,
    cleanupAfterDays: 365,
    
    // Webhook Settings
    enableWebhooks: true,
    webhookUrl: 'https://api.example.com/webhook',
    webhookSecret: '',
    webhookEvents: ['download_complete', 'download_failed', 'new_video'],
    webhookTimeout: 30,
    
    // YouTube Settings
    apiKey: '',
    checkInterval: 300, // seconds
    enablePlaylistMonitoring: true,
    maxVideosPerPlaylist: 1000,
    skipShorts: false,
    skipLiveStreams: true,
    
    // Security Settings
    enableAuth: false,
    username: 'admin',
    password: '',
    sessionTimeout: 3600, // seconds
    enableSSL: false,
    sslCertPath: '',
    sslKeyPath: '',
    
    // Notification Settings
    emailNotifications: false,
    emailServer: '',
    emailPort: 587,
    emailUsername: '',
    emailPassword: '',
    discordWebhook: '',
    slackWebhook: ''
  })

  const [testResults, setTestResults] = useState({})
  const [isTesting, setIsTesting] = useState({})

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }))
  }

  const handleSave = () => {
    onSave(settings)
    onClose()
  }

  const testConnection = async (type) => {
    setIsTesting(prev => ({ ...prev, [type]: true }))
    
    // Simulate API test
    setTimeout(() => {
      const success = Math.random() > 0.3 // 70% success rate for demo
      setTestResults(prev => ({ 
        ...prev, 
        [type]: { 
          success, 
          message: success ? 'Connection successful' : 'Connection failed',
          timestamp: new Date().toLocaleTimeString()
        }
      }))
      setIsTesting(prev => ({ ...prev, [type]: false }))
    }, 2000)
  }

  const TestButton = ({ type, label }) => (
    <Button
      variant="outline"
      size="sm"
      onClick={() => testConnection(type)}
      disabled={isTesting[type]}
      className="ml-2"
    >
      {isTesting[type] ? (
        <RefreshCw className="w-4 h-4 animate-spin" />
      ) : (
        <TestTube className="w-4 h-4" />
      )}
      {isTesting[type] ? 'Testing...' : `Test ${label}`}
    </Button>
  )

  const TestResult = ({ type }) => {
    const result = testResults[type]
    if (!result) return null

    return (
      <div className={`flex items-center space-x-2 mt-2 text-sm ${
        result.success ? 'text-green-500' : 'text-red-500'
      }`}>
        {result.success ? (
          <CheckCircle className="w-4 h-4" />
        ) : (
          <AlertTriangle className="w-4 h-4" />
        )}
        <span>{result.message}</span>
        <span className="text-muted-foreground">({result.timestamp})</span>
      </div>
    )
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card border border-border rounded-lg w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-2">
            <SettingsIcon className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Settings</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="overflow-y-auto max-h-[calc(90vh-140px)]">
          <Tabs defaultValue="general" className="p-6">
            <TabsList className="grid w-full grid-cols-6 mb-6">
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="download">Download</TabsTrigger>
              <TabsTrigger value="storage">Storage</TabsTrigger>
              <TabsTrigger value="webhooks">Webhooks</TabsTrigger>
              <TabsTrigger value="security">Security</TabsTrigger>
              <TabsTrigger value="notifications">Alerts</TabsTrigger>
            </TabsList>

            {/* General Settings */}
            <TabsContent value="general" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Application Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="appName">Application Name</Label>
                      <Input
                        id="appName"
                        value={settings.appName}
                        onChange={(e) => updateSetting('appName', e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="language">Language</Label>
                      <Select value={settings.language} onValueChange={(value) => updateSetting('language', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="es">Spanish</SelectItem>
                          <SelectItem value="fr">French</SelectItem>
                          <SelectItem value="de">German</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="autoStart">Auto-start on system boot</Label>
                      <p className="text-sm text-muted-foreground">Automatically start TubeArchivist when the system boots</p>
                    </div>
                    <Switch
                      id="autoStart"
                      checked={settings.autoStart}
                      onCheckedChange={(checked) => updateSetting('autoStart', checked)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label htmlFor="enableNotifications">Enable Notifications</Label>
                      <p className="text-sm text-muted-foreground">Show system notifications for important events</p>
                    </div>
                    <Switch
                      id="enableNotifications"
                      checked={settings.enableNotifications}
                      onCheckedChange={(checked) => updateSetting('enableNotifications', checked)}
                    />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Youtube className="w-5 h-5" />
                    <span>YouTube API Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="apiKey">YouTube API Key</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="apiKey"
                        type="password"
                        value={settings.apiKey}
                        onChange={(e) => updateSetting('apiKey', e.target.value)}
                        placeholder="Enter your YouTube API key"
                      />
                      <TestButton type="youtube" label="API" />
                    </div>
                    <TestResult type="youtube" />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="checkInterval">Check Interval (seconds)</Label>
                      <Input
                        id="checkInterval"
                        type="number"
                        value={settings.checkInterval}
                        onChange={(e) => updateSetting('checkInterval', parseInt(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="maxVideosPerPlaylist">Max Videos per Playlist</Label>
                      <Input
                        id="maxVideosPerPlaylist"
                        type="number"
                        value={settings.maxVideosPerPlaylist}
                        onChange={(e) => updateSetting('maxVideosPerPlaylist', parseInt(e.target.value))}
                      />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <Label>Skip YouTube Shorts</Label>
                      <Switch
                        checked={settings.skipShorts}
                        onCheckedChange={(checked) => updateSetting('skipShorts', checked)}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label>Skip Live Streams</Label>
                      <Switch
                        checked={settings.skipLiveStreams}
                        onCheckedChange={(checked) => updateSetting('skipLiveStreams', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Download Settings */}
            <TabsContent value="download" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Download Configuration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label htmlFor="maxConcurrentDownloads">Max Concurrent Downloads</Label>
                      <Input
                        id="maxConcurrentDownloads"
                        type="number"
                        min="1"
                        max="10"
                        value={settings.maxConcurrentDownloads}
                        onChange={(e) => updateSetting('maxConcurrentDownloads', parseInt(e.target.value))}
                      />
                    </div>
                    <div>
                      <Label htmlFor="downloadQuality">Video Quality</Label>
                      <Select value={settings.downloadQuality} onValueChange={(value) => updateSetting('downloadQuality', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="4k">4K (2160p)</SelectItem>
                          <SelectItem value="1440p">1440p</SelectItem>
                          <SelectItem value="1080p">1080p</SelectItem>
                          <SelectItem value="720p">720p</SelectItem>
                          <SelectItem value="480p">480p</SelectItem>
                          <SelectItem value="best">Best Available</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="downloadFormat">Video Format</Label>
                      <Select value={settings.downloadFormat} onValueChange={(value) => updateSetting('downloadFormat', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="mp4">MP4</SelectItem>
                          <SelectItem value="mkv">MKV</SelectItem>
                          <SelectItem value="webm">WebM</SelectItem>
                          <SelectItem value="avi">AVI</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="downloadPath">Download Path</Label>
                    <Input
                      id="downloadPath"
                      value={settings.downloadPath}
                      onChange={(e) => updateSetting('downloadPath', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="retryAttempts">Retry Attempts</Label>
                    <Input
                      id="retryAttempts"
                      type="number"
                      min="0"
                      max="10"
                      value={settings.retryAttempts}
                      onChange={(e) => updateSetting('retryAttempts', parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Download Subtitles</Label>
                        <p className="text-sm text-muted-foreground">Automatically download available subtitles</p>
                      </div>
                      <Switch
                        checked={settings.enableSubtitles}
                        onCheckedChange={(checked) => updateSetting('enableSubtitles', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Download Thumbnails</Label>
                        <p className="text-sm text-muted-foreground">Save video thumbnails</p>
                      </div>
                      <Switch
                        checked={settings.enableThumbnails}
                        onCheckedChange={(checked) => updateSetting('enableThumbnails', checked)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <Label>Download Metadata</Label>
                        <p className="text-sm text-muted-foreground">Save video metadata and descriptions</p>
                      </div>
                      <Switch
                        checked={settings.enableMetadata}
                        onCheckedChange={(checked) => updateSetting('enableMetadata', checked)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Storage Settings */}
            <TabsContent value="storage" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <HardDrive className="w-5 h-5" />
                    <span>Storage Configuration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="storageLocation">Storage Location</Label>
                    <Input
                      id="storageLocation"
                      value={settings.storageLocation}
                      onChange={(e) => updateSetting('storageLocation', e.target.value)}
                    />
                  </div>

                  <div>
                    <Label htmlFor="maxStorageSize">Max Storage Size (GB)</Label>
                    <Input
                      id="maxStorageSize"
                      type="number"
                      value={settings.maxStorageSize}
                      onChange={(e) => updateSetting('maxStorageSize', parseInt(e.target.value))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Compression</Label>
                      <p className="text-sm text-muted-foreground">Compress videos to save storage space</p>
                    </div>
                    <Switch
                      checked={settings.enableCompression}
                      onCheckedChange={(checked) => updateSetting('enableCompression', checked)}
                    />
                  </div>

                  {settings.enableCompression && (
                    <div>
                      <Label htmlFor="compressionQuality">Compression Quality (%)</Label>
                      <Input
                        id="compressionQuality"
                        type="number"
                        min="10"
                        max="100"
                        value={settings.compressionQuality}
                        onChange={(e) => updateSetting('compressionQuality', parseInt(e.target.value))}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Backup</Label>
                      <p className="text-sm text-muted-foreground">Create backups of downloaded content</p>
                    </div>
                    <Switch
                      checked={settings.enableBackup}
                      onCheckedChange={(checked) => updateSetting('enableBackup', checked)}
                    />
                  </div>

                  {settings.enableBackup && (
                    <div>
                      <Label htmlFor="backupLocation">Backup Location</Label>
                      <Input
                        id="backupLocation"
                        value={settings.backupLocation}
                        onChange={(e) => updateSetting('backupLocation', e.target.value)}
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Auto-cleanup Old Files</Label>
                      <p className="text-sm text-muted-foreground">Automatically delete old files to free space</p>
                    </div>
                    <Switch
                      checked={settings.cleanupOldFiles}
                      onCheckedChange={(checked) => updateSetting('cleanupOldFiles', checked)}
                    />
                  </div>

                  {settings.cleanupOldFiles && (
                    <div>
                      <Label htmlFor="cleanupAfterDays">Delete files older than (days)</Label>
                      <Input
                        id="cleanupAfterDays"
                        type="number"
                        min="1"
                        value={settings.cleanupAfterDays}
                        onChange={(e) => updateSetting('cleanupAfterDays', parseInt(e.target.value))}
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Webhook Settings */}
            <TabsContent value="webhooks" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Webhook className="w-5 h-5" />
                    <span>Webhook Configuration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Webhooks</Label>
                      <p className="text-sm text-muted-foreground">Send HTTP notifications for events</p>
                    </div>
                    <Switch
                      checked={settings.enableWebhooks}
                      onCheckedChange={(checked) => updateSetting('enableWebhooks', checked)}
                    />
                  </div>

                  {settings.enableWebhooks && (
                    <>
                      <div>
                        <Label htmlFor="webhookUrl">Webhook URL</Label>
                        <div className="flex items-center space-x-2">
                          <Input
                            id="webhookUrl"
                            value={settings.webhookUrl}
                            onChange={(e) => updateSetting('webhookUrl', e.target.value)}
                            placeholder="https://api.example.com/webhook"
                          />
                          <TestButton type="webhook" label="Webhook" />
                        </div>
                        <TestResult type="webhook" />
                      </div>

                      <div>
                        <Label htmlFor="webhookSecret">Webhook Secret</Label>
                        <Input
                          id="webhookSecret"
                          type="password"
                          value={settings.webhookSecret}
                          onChange={(e) => updateSetting('webhookSecret', e.target.value)}
                          placeholder="Optional secret for webhook verification"
                        />
                      </div>

                      <div>
                        <Label htmlFor="webhookTimeout">Timeout (seconds)</Label>
                        <Input
                          id="webhookTimeout"
                          type="number"
                          min="5"
                          max="300"
                          value={settings.webhookTimeout}
                          onChange={(e) => updateSetting('webhookTimeout', parseInt(e.target.value))}
                        />
                      </div>

                      <div>
                        <Label>Webhook Events</Label>
                        <div className="grid grid-cols-2 gap-2 mt-2">
                          {['download_complete', 'download_failed', 'new_video', 'storage_full', 'system_error'].map((event) => (
                            <div key={event} className="flex items-center space-x-2">
                              <input
                                type="checkbox"
                                id={event}
                                checked={settings.webhookEvents.includes(event)}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    updateSetting('webhookEvents', [...settings.webhookEvents, event])
                                  } else {
                                    updateSetting('webhookEvents', settings.webhookEvents.filter(e => e !== event))
                                  }
                                }}
                                className="rounded border-border"
                              />
                              <Label htmlFor={event} className="text-sm">{event.replace('_', ' ')}</Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Settings */}
            <TabsContent value="security" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="w-5 h-5" />
                    <span>Security Configuration</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable Authentication</Label>
                      <p className="text-sm text-muted-foreground">Require login to access the dashboard</p>
                    </div>
                    <Switch
                      checked={settings.enableAuth}
                      onCheckedChange={(checked) => updateSetting('enableAuth', checked)}
                    />
                  </div>

                  {settings.enableAuth && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="username">Username</Label>
                          <Input
                            id="username"
                            value={settings.username}
                            onChange={(e) => updateSetting('username', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="password">Password</Label>
                          <Input
                            id="password"
                            type="password"
                            value={settings.password}
                            onChange={(e) => updateSetting('password', e.target.value)}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="sessionTimeout">Session Timeout (seconds)</Label>
                        <Input
                          id="sessionTimeout"
                          type="number"
                          min="300"
                          value={settings.sessionTimeout}
                          onChange={(e) => updateSetting('sessionTimeout', parseInt(e.target.value))}
                        />
                      </div>
                    </>
                  )}

                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Enable SSL/HTTPS</Label>
                      <p className="text-sm text-muted-foreground">Use SSL encryption for web interface</p>
                    </div>
                    <Switch
                      checked={settings.enableSSL}
                      onCheckedChange={(checked) => updateSetting('enableSSL', checked)}
                    />
                  </div>

                  {settings.enableSSL && (
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="sslCertPath">SSL Certificate Path</Label>
                        <Input
                          id="sslCertPath"
                          value={settings.sslCertPath}
                          onChange={(e) => updateSetting('sslCertPath', e.target.value)}
                          placeholder="/path/to/cert.pem"
                        />
                      </div>
                      <div>
                        <Label htmlFor="sslKeyPath">SSL Key Path</Label>
                        <Input
                          id="sslKeyPath"
                          value={settings.sslKeyPath}
                          onChange={(e) => updateSetting('sslKeyPath', e.target.value)}
                          placeholder="/path/to/key.pem"
                        />
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notification Settings */}
            <TabsContent value="notifications" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bell className="w-5 h-5" />
                    <span>Notification Settings</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label>Email Notifications</Label>
                      <p className="text-sm text-muted-foreground">Send notifications via email</p>
                    </div>
                    <Switch
                      checked={settings.emailNotifications}
                      onCheckedChange={(checked) => updateSetting('emailNotifications', checked)}
                    />
                  </div>

                  {settings.emailNotifications && (
                    <>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="emailServer">SMTP Server</Label>
                          <Input
                            id="emailServer"
                            value={settings.emailServer}
                            onChange={(e) => updateSetting('emailServer', e.target.value)}
                            placeholder="smtp.gmail.com"
                          />
                        </div>
                        <div>
                          <Label htmlFor="emailPort">SMTP Port</Label>
                          <Input
                            id="emailPort"
                            type="number"
                            value={settings.emailPort}
                            onChange={(e) => updateSetting('emailPort', parseInt(e.target.value))}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="emailUsername">Email Username</Label>
                          <Input
                            id="emailUsername"
                            value={settings.emailUsername}
                            onChange={(e) => updateSetting('emailUsername', e.target.value)}
                          />
                        </div>
                        <div>
                          <Label htmlFor="emailPassword">Email Password</Label>
                          <Input
                            id="emailPassword"
                            type="password"
                            value={settings.emailPassword}
                            onChange={(e) => updateSetting('emailPassword', e.target.value)}
                          />
                        </div>
                      </div>

                      <TestButton type="email" label="Email" />
                      <TestResult type="email" />
                    </>
                  )}

                  <div>
                    <Label htmlFor="discordWebhook">Discord Webhook URL</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="discordWebhook"
                        value={settings.discordWebhook}
                        onChange={(e) => updateSetting('discordWebhook', e.target.value)}
                        placeholder="https://discord.com/api/webhooks/..."
                      />
                      <TestButton type="discord" label="Discord" />
                    </div>
                    <TestResult type="discord" />
                  </div>

                  <div>
                    <Label htmlFor="slackWebhook">Slack Webhook URL</Label>
                    <div className="flex items-center space-x-2">
                      <Input
                        id="slackWebhook"
                        value={settings.slackWebhook}
                        onChange={(e) => updateSetting('slackWebhook', e.target.value)}
                        placeholder="https://hooks.slack.com/services/..."
                      />
                      <TestButton type="slack" label="Slack" />
                    </div>
                    <TestResult type="slack" />
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex items-center justify-between p-6 border-t border-border">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Database className="w-4 h-4" />
            <span>Settings will be saved to configuration file</span>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex items-center space-x-2">
              <Save className="w-4 h-4" />
              <span>Save Settings</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings


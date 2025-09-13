import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Progress } from '@/components/ui/progress.jsx'
import { 
  CheckCircle, 
  Clock, 
  AlertTriangle, 
  Zap, 
  Youtube, 
  Terminal, 
  Server,
  ArrowRight
} from 'lucide-react'

const WorkflowStatus = ({ className }) => {
  const workflowSteps = [
    {
      id: 'trigger',
      name: 'YouTube Monitor',
      icon: Youtube,
      status: 'active',
      description: 'Monitoring 15 playlists',
      lastActivity: '2 min ago',
      metrics: { checked: 247, new: 3 }
    },
    {
      id: 'webhook',
      name: 'Webhook Handler',
      icon: Zap,
      status: 'active',
      description: 'Processing triggers',
      lastActivity: '1 min ago',
      metrics: { received: 12, processed: 12 }
    },
    {
      id: 'engine',
      name: 'yt-dlp Engine',
      icon: Terminal,
      status: 'processing',
      description: 'Downloading video content',
      lastActivity: 'now',
      metrics: { queue: 4, active: 2 }
    },
    {
      id: 'storage',
      name: 'NAS Storage',
      icon: Server,
      status: 'healthy',
      description: 'Storing media files',
      lastActivity: '30 sec ago',
      metrics: { stored: 1247, size: '2.3TB' }
    }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-500'
      case 'processing': return 'text-blue-500'
      case 'healthy': return 'text-green-500'
      case 'warning': return 'text-yellow-500'
      case 'error': return 'text-red-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'active': return CheckCircle
      case 'processing': return Clock
      case 'healthy': return CheckCircle
      case 'warning': return AlertTriangle
      case 'error': return AlertTriangle
      default: return Clock
    }
  }

  return (
    <Card className={`bg-card border-border ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Workflow Status</span>
          <Badge variant="default" className="bg-green-500/20 text-green-500 border-green-500/30">
            All Systems Operational
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {workflowSteps.map((step, index) => {
            const StatusIcon = getStatusIcon(step.status)
            const StepIcon = step.icon
            
            return (
              <div key={step.id} className="relative">
                <div className="flex items-center space-x-4 p-4 bg-secondary/50 rounded-lg border border-border/50 hover:bg-secondary/70 transition-colors">
                  <div className="flex-shrink-0">
                    <div className="relative">
                      <div className="w-12 h-12 bg-card border border-border rounded-lg flex items-center justify-center">
                        <StepIcon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="absolute -bottom-1 -right-1">
                        <StatusIcon className={`w-4 h-4 ${getStatusColor(step.status)}`} />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-medium">{step.name}</h4>
                      <span className="text-xs text-muted-foreground">{step.lastActivity}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mb-2">{step.description}</p>
                    
                    <div className="flex items-center space-x-4 text-xs">
                      {Object.entries(step.metrics).map(([key, value]) => (
                        <div key={key} className="flex items-center space-x-1">
                          <span className="text-muted-foreground capitalize">{key}:</span>
                          <span className="text-foreground font-medium">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                {/* Connection arrow */}
                {index < workflowSteps.length - 1 && (
                  <div className="flex justify-center my-2">
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </div>
            )
          })}
        </div>
        
        {/* Overall metrics */}
        <div className="mt-6 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary">98.5%</div>
              <div className="text-xs text-muted-foreground">Uptime</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">2.1s</div>
              <div className="text-xs text-muted-foreground">Avg Response</div>
            </div>
            <div>
              <div className="text-lg font-bold text-green-500">1,247</div>
              <div className="text-xs text-muted-foreground">Total Downloads</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default WorkflowStatus


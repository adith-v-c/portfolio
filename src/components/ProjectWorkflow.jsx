import { useState } from 'react'
import './ProjectWorkflow.css'
import { AtomIcon, BotIcon, DatabaseIcon, PlugIcon, RadioIcon, SettingsIcon, UserIcon } from './Icons'

const TYPE_CONFIG = {
  user: { label: 'User Action', Icon: UserIcon, color: 'var(--flow-user)' },
  ui: { label: 'UI / React', Icon: AtomIcon, color: 'var(--flow-ui)' },
  api: { label: 'API / Network', Icon: PlugIcon, color: 'var(--flow-api)' },
  server: { label: 'Server / Logic', Icon: SettingsIcon, color: 'var(--flow-server)' },
  db: { label: 'Database', Icon: DatabaseIcon, color: 'var(--flow-db)' },
  ml: { label: 'ML / AI Model', Icon: BotIcon, color: 'var(--flow-ml)' },
  external: { label: 'External Service', Icon: RadioIcon, color: 'var(--flow-external)' },
}

export default function ProjectWorkflow({ id, flows, accentColor }) {
  const [activeTab, setActiveTab] = useState(0)

  if (!flows || flows.length === 0) return null

  const currentFlow = flows[activeTab] || flows[0]

  return (
    <div id={id} className="project-workflow-container" style={{ '--project-accent': accentColor }}>
      {flows.length > 1 && (
        <div className="flow-tabs">
          {flows.map((flow, idx) => (
            <button
              key={flow.name}
              type="button"
              className={`flow-tab-btn ${activeTab === idx ? 'active' : ''}`}
              onClick={(e) => {
                e.stopPropagation()
                setActiveTab(idx)
              }}
            >
              {flow.name}
            </button>
          ))}
        </div>
      )}

      <div className="flow-diagram">
        <div className="flow-line-track">
          <div className="flow-line-pulse" />
        </div>

        <div className="flow-steps">
          {currentFlow.steps.map((step, stepIdx) => {
            const config = TYPE_CONFIG[step.type] || TYPE_CONFIG.ui
            const StepIcon = config.Icon
            return (
              <div key={stepIdx} className="flow-step-item">
                <div className="flow-step-dot" style={{ backgroundColor: config.color, color: 'var(--button-text)', boxShadow: `0 0 8px ${config.color}` }}>
                  <span className="flow-step-icon"><StepIcon size={11} /></span>
                </div>
                <div className="flow-step-content">
                  <span
                    className="flow-step-badge"
                    style={{
                      color: config.color,
                      backgroundColor: `color-mix(in srgb, ${config.color} 12%, transparent)`,
                      borderColor: `color-mix(in srgb, ${config.color} 28%, transparent)`,
                    }}
                  >
                    {config.label}
                  </span>
                  <p className="flow-step-label">{step.label}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

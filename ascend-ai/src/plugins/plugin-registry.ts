// Plugin System (Этап 17). Ядро не знает заранее о плагинах — каждый
// регистрируется здесь и подключается динамически: роут, пункт меню,
// собственные Dexie-таблицы, разрешения на доступ к данным других модулей.
export interface PluginPermissions {
  read?: string[]  // имена таблиц/модулей, к которым плагину нужен доступ на чтение
  write?: string[]
}

export interface PluginDefinition {
  id: string
  version: string
  routes?: { path: string; component: React.ComponentType }[]
  navItem?: { label: string; icon: string }
  dbTables?: Record<string, string> // передаётся в db.version(N).stores()
  permissions?: PluginPermissions
}

const registry = new Map<string, PluginDefinition>()

export function registerPlugin(plugin: PluginDefinition) {
  if (registry.has(plugin.id)) {
    throw new Error(`Plugin "${plugin.id}" is already registered`)
  }
  registry.set(plugin.id, plugin)
}

export function getRegisteredPlugins() {
  return Array.from(registry.values())
}

export function getPlugin(id: string) {
  return registry.get(id)
}

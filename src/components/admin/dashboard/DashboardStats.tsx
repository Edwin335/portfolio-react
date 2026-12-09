import type { Project } from '../../../types/project'
import Card from '../../ui/Card'

interface DashboardStatsProps {
  projects: Project[]
}

// Tarjetas de resumen del dashboard.
function DashboardStats({ projects }: DashboardStatsProps) {
  const publishedCount = projects.filter((project) => project.is_published).length

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 md:gap-6">
      <Card as="article" className="p-5 sm:p-6">
        <p className="text-sm text-gray-400">Total de proyectos</p>
        <p className="mt-3 text-4xl font-bold">{projects.length}</p>
      </Card>

      <Card as="article" className="p-5 sm:p-6">
        <p className="text-sm text-gray-400">Proyectos publicados</p>
        <p className="mt-3 text-4xl font-bold">{publishedCount}</p>
      </Card>

      <Card as="article" className="p-5 sm:p-6">
        <p className="text-sm text-gray-400">Estado del sistema</p>
        <p className="mt-3 text-xl font-semibold text-green-400">
          En desarrollo
        </p>
      </Card>
    </section>
  )
}

export default DashboardStats

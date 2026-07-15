import { useState, useMemo } from 'react'
import GlassCard from './GlassCard'
import GlassButton from './GlassButton'
import Input from './Input'

export default function ResultsTable({ resultados, onExport }) {
  const [filtro, setFiltro] = useState('')

  const resultadosFiltrados = useMemo(() => {
    if (!filtro.trim()) return resultados
    const term = filtro.toLowerCase()
    return resultados.filter((r) => {
      const campos = [
        r.nombre,
        r.url,
        r.direccion,
        r.notas,
        ...(r.emails || []),
      ].join(' ').toLowerCase()
      return campos.includes(term)
    })
  }, [resultados, filtro])

  return (
    <section className="max-w-[1200px] mx-auto px-6 md:px-12 py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <h2 className="font-aeonikpro text-[28px] leading-[1.14] font-medium text-gradient">
          Resultados ({resultadosFiltrados.length})
        </h2>
        <GlassButton onClick={onExport}>
          Descargar CSV
        </GlassButton>
      </div>

      <div className="mb-6">
        <Input
          type="text"
          placeholder="Filtrar por nombre, URL o correo..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>

      {resultadosFiltrados.length === 0 ? (
        <GlassCard className="text-center py-12">
          <p className="text-base text-fog-veil">No hay resultados que coincidan con el filtro.</p>
        </GlassCard>
      ) : (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(186, 215, 247, 0.12)' }}>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist pr-4">Nombre</th>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist pr-4">URL</th>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist pr-4">Correos</th>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist">Notas</th>
              </tr>
            </thead>
            <tbody>
              {resultadosFiltrados.map((r, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid rgba(186, 215, 247, 0.08)' }} className="last:border-0">
                  <td className="py-4 text-base font-medium text-pure-white align-top pr-4">
                    {r.nombre}
                  </td>
                  <td className="py-4 text-sm align-top pr-4">
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline underline-offset-4 decoration-frost-glow/50 hover:text-moon-mist break-all"
                    >
                      {r.url}
                    </a>
                  </td>
                  <td className="py-4 text-sm align-top pr-4">
                    {r.emails.length > 0 ? (
                      r.emails.join('; ')
                    ) : (
                      <span className="text-fog-veil">—</span>
                    )}
                  </td>
                  <td className="py-4 text-sm text-fog-veil align-top max-w-xs">
                    {r.notas}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}
    </section>
  )
}

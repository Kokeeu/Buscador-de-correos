import { useState, useMemo } from 'react'
import GlassCard from './GlassCard'
import GlassButton from './GlassButton'
import Input from './Input'
import { useLanguage } from '../i18n/useLanguage.jsx'

export default function ResultsTable({ resultados, onExport }) {
  const { t } = useLanguage()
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
          {t('resultsTable.title', { count: resultadosFiltrados.length })}
        </h2>
        <GlassButton onClick={onExport}>
          {t('resultsTable.downloadCsv')}
        </GlassButton>
      </div>

      <div className="mb-6">
        <Input
          type="text"
          placeholder={t('resultsTable.filterPlaceholder')}
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
        />
      </div>

      {resultadosFiltrados.length === 0 ? (
        <GlassCard className="text-center py-12">
          <p className="text-base text-fog-veil">{t('resultsTable.noFilterResults')}</p>
        </GlassCard>
      ) : (
        <GlassCard className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr style={{ borderBottom: '1px solid rgba(186, 215, 247, 0.12)' }}>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist pr-4">{t('resultsTable.name')}</th>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist pr-4">{t('resultsTable.url')}</th>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist pr-4">{t('resultsTable.emails')}</th>
                <th className="pb-4 text-[12px] uppercase tracking-[0.05em] font-medium text-moon-mist">{t('resultsTable.notes')}</th>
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

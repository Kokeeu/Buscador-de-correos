import { useEffect, useRef, useState } from 'react'
import Hero from './components/Hero'
import SearchForm from './components/SearchForm'
import ResultsTable from './components/ResultsTable'
import ProgressBar from './components/ProgressBar'
import BlueprintGrid from './components/BlueprintGrid'
import Spotlight from './components/Spotlight'
import GlassCard from './components/GlassCard'
import Features from './components/Features'

import ToastContainer from './components/ToastContainer'
import { useLanguage } from './i18n/useLanguage.jsx'

const API_URL = 'http://localhost:5000/api'

function App() {
  const { t } = useLanguage()
  const [resultados, setResultados] = useState([])
  const [meta, setMeta] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progreso, setProgreso] = useState(null)
  const [toasts, setToasts] = useState([])
  const eventSourceRef = useRef(null)

  useEffect(() => {
    return () => {
      if (eventSourceRef.current) {
        eventSourceRef.current.close()
      }
    }
  }, [])

  const addToast = (message) => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, message }])
    setTimeout(() => removeToast(id), 4000)
  }

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }


  const finalizarBusqueda = () => {
    setLoading(false)
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
      eventSourceRef.current = null
    }
  }

  const handleSearch = async (payload) => {
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
      eventSourceRef.current = null
    }
    setLoading(true)
    setError(null)
    setResultados([])
    setMeta(null)
    setProgreso(null)

    try {
      const response = await fetch(`${API_URL}/buscar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      const data = await response.json()
      if (!data.ok || !data.session_id) {
        setError(data.error || t('app.searchStartError'))
        setLoading(false)
        return
      }

      const es = new EventSource(`${API_URL}/buscar/progreso?id=${data.session_id}`)
      eventSourceRef.current = es

      es.onmessage = (event) => {
        const msg = JSON.parse(event.data)
        setProgreso({
          estado: msg.estado,
          mensaje: msg.mensaje,
          total: msg.total,
          procesados: msg.procesados,
        })

        if (msg.estado === 'completado') {
          const filtrados = msg.meta?.solo_con_correo
            ? msg.data.filter((r) => Array.isArray(r.emails) && r.emails.length > 0)
            : msg.data
          setResultados(filtrados)
          setMeta(msg.meta || null)
          addToast(t('app.searchCompleted', { count: filtrados.length }))
          finalizarBusqueda()
        } else if (msg.estado === 'error') {
          setError(msg.error || t('app.searchError'))
          addToast(msg.error || t('app.searchError'))
          finalizarBusqueda()
        }
      }

      es.onerror = () => {
        setError(t('app.progressConnectionError'))
        finalizarBusqueda()
      }
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  const handleExport = async () => {
    try {
      const response = await fetch(`${API_URL}/exportar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: resultados }),
      })
      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'resultados.csv'
      a.click()
      window.URL.revokeObjectURL(url)
      addToast(t('app.csvDownloaded'))
    } catch (err) {
      setError(err.message)
      addToast(err.message)
    }
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden" style={{ backgroundColor: '#05060f' }}>
      <BlueprintGrid />
      <Spotlight />
      
      <Hero />
      
      <Features />
      
      <main className="flex-1 relative z-10">
        <SearchForm onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-8">
            <GlassCard className="text-base text-pure-white">
              {error}
            </GlassCard>
          </div>
        )}

        {loading && progreso && (
          <div className="pt-8">
            <ProgressBar
              estado={progreso.estado}
              mensaje={progreso.mensaje}
              total={progreso.total}
              procesados={progreso.procesados}
            />
          </div>
        )}

        {!loading && meta && (
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-8">
            <GlassCard>
              <div className="flex flex-wrap gap-8">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.1em] text-moon-mist block">{t('app.consulted')}</span>
                  <span className="font-aeonikpro text-2xl font-medium text-pure-white">{meta.total_consultados}</span>
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[0.1em] text-moon-mist block">{t('app.withEmail')}</span>
                  <span className="font-aeonikpro text-2xl font-medium text-pure-white">{meta.total_con_correo}</span>
                </div>
                {meta.solo_con_correo && (
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-moon-mist block">{t('app.discarded')}</span>
                    <span className="font-aeonikpro text-2xl font-medium text-pure-white">
                      {meta.total_consultados - meta.total_con_correo}
                    </span>
                  </div>
                )}
                {meta.solo_con_correo && meta.paginas_consultadas && (
                  <div>
                    <span className="text-[10px] uppercase tracking-[0.1em] text-moon-mist block">{t('app.pagesConsulted')}</span>
                    <span className="font-aeonikpro text-2xl font-medium text-pure-white">{meta.paginas_consultadas}</span>
                  </div>
                )}
              </div>
            </GlassCard>
          </div>
        )}

        {!loading && resultados.length > 0 && (
          <ResultsTable resultados={resultados} onExport={handleExport} />
        )}

        {!loading && resultados.length === 0 && meta && (
          <div className="max-w-[1200px] mx-auto px-6 md:px-12 pt-8 pb-12 text-center">
            <p className="text-base text-fog-veil">
              {t('app.noBusinessWithEmail')}
            </p>
          </div>
        )}
      </main>
      
      <footer className="relative z-10 py-12 px-6 md:px-12 text-center">
        <div className="max-w-[1200px] mx-auto text-sm text-moon-mist">
          {t('app.footer')}
        </div>
      </footer>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </div>
  )
}

export default App

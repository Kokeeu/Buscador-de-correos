import { useState } from 'react'
import GlassCard from './GlassCard'
import GlassButton from './GlassButton'
import Input from './Input'
import MapPicker from './MapPicker'

const API_URL = 'http://localhost:5000/api'

export default function SearchForm({ onSearch, loading }) {
  const [tipo, setTipo] = useState('coordenadas')
  const [lat, setLat] = useState('9.9281')
  const [lng, setLng] = useState('-84.0907')
  const [radio, setRadio] = useState('5000')
  const [query, setQuery] = useState('')
  const [maxResultados, setMaxResultados] = useState('20')
  const [soloConCorreo, setSoloConCorreo] = useState(false)
  const [geoError, setGeoError] = useState(null)
  const [direccion, setDireccion] = useState('')
  const [direccionError, setDireccionError] = useState(null)
  const [direccionLoading, setDireccionLoading] = useState(false)

  const handleMapChange = (nuevaLat, nuevaLng) => {
    setLat(nuevaLat.toFixed(6))
    setLng(nuevaLng.toFixed(6))
  }

  const usarMiUbicacion = () => {
    setGeoError(null)
    if (!navigator.geolocation) {
      setGeoError('Tu navegador no soporta geolocalizacion')
      return
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLat(pos.coords.latitude.toFixed(6))
        setLng(pos.coords.longitude.toFixed(6))
      },
      (err) => {
        setGeoError(`No se pudo obtener tu ubicacion: ${err.message}`)
      }
    )
  }

  const buscarDireccion = async () => {
    setDireccionError(null)
    if (!direccion.trim()) {
      setDireccionError('Escribe una direccion o ciudad')
      return
    }
    setDireccionLoading(true)
    try {
      const res = await fetch(`${API_URL}/geocodificar?q=${encodeURIComponent(direccion)}`)
      const data = await res.json()
      if (!data.ok) {
        setDireccionError(data.error || 'No se encontro la direccion')
      } else {
        setLat(data.lat.toFixed(6))
        setLng(data.lng.toFixed(6))
      }
    } catch (err) {
      setDireccionError(err.message)
    } finally {
      setDireccionLoading(false)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const payload = {
      tipo,
      max_resultados: parseInt(maxResultados, 10) || 20,
      solo_con_correo: soloConCorreo,
    }
    if (tipo === 'query') {
      payload.query = query
    } else {
      payload.lat = parseFloat(lat)
      payload.lng = parseFloat(lng)
      payload.radio = parseInt(radio, 10) || 5000
    }
    onSearch(payload)
  }

  return (
    <section className="relative z-10 px-6 md:px-12">
      <GlassCard className="max-w-[1200px] mx-auto">
        <form onSubmit={handleSubmit}>
          <div className="flex flex-wrap gap-3 mb-8">
            <GlassButton
              type="button"
              onClick={() => setTipo('coordenadas')}
              className={tipo === 'coordenadas' ? 'bg-luminous-fill' : ''}
            >
              Coordenadas
            </GlassButton>
            <GlassButton
              type="button"
              onClick={() => setTipo('query')}
              className={tipo === 'query' ? 'bg-luminous-fill' : ''}
            >
              Texto libre
            </GlassButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {tipo === 'coordenadas' ? (
              <>
                <Input label="Latitud" type="number" step="any" value={lat} onChange={(e) => setLat(e.target.value)} required />
                <Input label="Longitud" type="number" step="any" value={lng} onChange={(e) => setLng(e.target.value)} required />
                <Input label="Radio (m)" type="number" value={radio} onChange={(e) => setRadio(e.target.value)} required />
                <Input label="Max resultados" type="number" value={maxResultados} onChange={(e) => setMaxResultados(e.target.value)} required />
              </>
            ) : (
              <>
                <div className="md:col-span-2">
                  <Input label="Query" type="text" placeholder="restaurantes en Costa Rica" value={query} onChange={(e) => setQuery(e.target.value)} required />
                </div>
                <Input label="Max resultados" type="number" value={maxResultados} onChange={(e) => setMaxResultados(e.target.value)} required />
              </>
            )}
          </div>

          {tipo === 'coordenadas' && (
            <>
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex gap-2">
                  <Input
                    label="Direccion o ciudad"
                    type="text"
                    placeholder="San Jose, Costa Rica"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                    className="flex-1"
                  />
                  <GlassButton
                    type="button"
                    onClick={buscarDireccion}
                    disabled={direccionLoading}
                    className="self-end"
                  >
                    {direccionLoading ? 'Buscando...' : 'Buscar'}
                  </GlassButton>
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={usarMiUbicacion}
                    className="text-sm font-medium text-frost-glow underline underline-offset-4 decoration-frost-glow/50 hover:text-moon-mist"
                  >
                    Usar mi ubicacion actual
                  </button>
                </div>
              </div>
              {(geoError || direccionError) && <p className="mt-2 text-sm text-fog-veil">{geoError || direccionError}</p>}
              <div className="mt-6">
                <MapPicker lat={parseFloat(lat) || 0} lng={parseFloat(lng) || 0} onChange={handleMapChange} />
              </div>
            </>
          )}

          <div className="mt-8 flex flex-col md:flex-row md:items-center gap-6">
            <GlassButton type="submit" disabled={loading}>
              {loading ? 'Buscando...' : 'Buscar correos'}
            </GlassButton>

            <label className="inline-flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={soloConCorreo}
                onChange={(e) => setSoloConCorreo(e.target.checked)}
                className="w-5 h-5 accent-void-violet border-glass-edge rounded"
              />
              <span className="text-sm text-frost-glow">Solo negocios con correo</span>
            </label>
          </div>
        </form>
      </GlassCard>
    </section>
  )
}

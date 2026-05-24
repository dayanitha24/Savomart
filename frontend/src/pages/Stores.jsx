import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { getStores } from '../api'

// Fix Leaflet default icon
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

const purpleIcon = new L.Icon({
  iconUrl: `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 36"><path d="M12 0C5.4 0 0 5.4 0 12c0 9 12 24 12 24S24 21 24 12C24 5.4 18.6 0 12 0z" fill="%23782B90"/><circle cx="12" cy="12" r="5" fill="%23FFF200"/></svg>`,
  iconSize: [24, 36],
  iconAnchor: [12, 36],
  popupAnchor: [0, -36],
})

function getDistance(lat1, lng1, lat2, lng2) {
  const R = 6371
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
  return (R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))).toFixed(1)
}

export default function Stores() {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)
  const [userLoc, setUserLoc] = useState(null)
  const [selected, setSelected] = useState(null)
  const [view, setView] = useState('map')

  useEffect(() => {
    getStores().then(r => {
      const list = r.data?.stores || r.data || []
      setStores(list)
    }).finally(() => setLoading(false))

    navigator.geolocation?.getCurrentPosition(
      p => setUserLoc({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => {}
    )
  }, [])

  const storesWithDist = stores.map(s => ({
    ...s,
    distance: userLoc ? getDistance(userLoc.lat, userLoc.lng, s.lat, s.lng) : null
  })).sort((a, b) => (a.distance ?? 999) - (b.distance ?? 999))

  if (loading) return <div className="page"><div className="spinner" /></div>

  const mapCenter = storesWithDist[0]
    ? [storesWithDist[0].lat, storesWithDist[0].lng]
    : [11.0168, 76.9558]

  return (
    <div className="page">
      <h1 className="page-title">Find a Store</h1>

      {/* View toggle */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {['map', 'list'].map(v => (
          <button key={v} onClick={() => setView(v)} style={{
            padding: '8px 20px', borderRadius: 999,
            border: view === v ? 'none' : '1.5px solid var(--border)',
            background: view === v ? 'var(--purple)' : '#fff',
            color: view === v ? '#fff' : 'var(--muted)',
            fontWeight: 600, fontSize: '0.85rem', cursor: 'pointer',
            textTransform: 'capitalize'
          }}>
            {v === 'map' ? '🗺 Map' : '📋 List'}
          </button>
        ))}
        {userLoc && (
          <span style={{ marginLeft: 'auto', fontSize: '0.8rem', color: 'var(--muted)', alignSelf: 'center' }}>
            📍 Location detected
          </span>
        )}
      </div>

      {view === 'map' ? (
        <div style={{ borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--shadow)' }}>
          <MapContainer center={mapCenter} zoom={12} style={{ height: 460, width: '100%' }}>
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='© <a href="https://openstreetmap.org">OpenStreetMap</a>'
            />
            {storesWithDist.map((s, i) => (
              <Marker key={i} position={[s.lat, s.lng]} icon={purpleIcon}>
                <Popup>
                  <div style={{ fontFamily: 'DM Sans, sans-serif', minWidth: 160 }}>
                    <strong style={{ color: '#782B90' }}>{s.name}</strong>
                    <p style={{ margin: '4px 0', fontSize: '0.8rem' }}>{s.address}</p>
                    {s.hours && <p style={{ fontSize: '0.78rem', color: '#666' }}>⏰ {s.hours}</p>}
                    {s.distance && <p style={{ fontSize: '0.78rem', color: '#782B90', fontWeight: 600 }}>📍 {s.distance} km away</p>}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {storesWithDist.map((s, i) => (
            <div key={i} className="card" style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              border: selected === i ? '2px solid var(--purple)' : '1px solid var(--border)',
              cursor: 'pointer'
            }} onClick={() => setSelected(i === selected ? null : i)}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 4 }}>
                  <span style={{
                    background: 'var(--purple)', color: 'var(--yellow)',
                    width: 28, height: 28, borderRadius: 8,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.75rem', fontWeight: 700
                  }}>{i + 1}</span>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem' }}>{s.name}</h3>
                  {i === 0 && userLoc && (
                    <span className="chip chip-yellow" style={{ fontSize: '0.7rem' }}>Nearest</span>
                  )}
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--muted)', paddingLeft: 38 }}>{s.address}</p>
                {s.hours && (
                  <p style={{ fontSize: '0.78rem', color: 'var(--muted)', paddingLeft: 38, marginTop: 2 }}>⏰ {s.hours}</p>
                )}
              </div>
              {s.distance && (
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <p style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--purple)', fontSize: '1.1rem' }}>
                    {s.distance} km
                  </p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--muted)' }}>away</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

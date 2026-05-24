<<<<<<< HEAD
import { useEffect, useState, useRef } from 'react'
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import L from 'leaflet'
import { getStores } from '../api'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})
const purpleIcon = new L.Icon({
  iconUrl:`data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 40'><path d='M14 0C6.27 0 0 6.27 0 14c0 10.5 14 26 14 26S28 24.5 28 14C28 6.27 21.73 0 14 0z' fill='%23782B90'/><circle cx='14' cy='14' r='6' fill='%23FFF200'/></svg>`,
  iconSize:[28,40], iconAnchor:[14,40], popupAnchor:[0,-38],
})

const IcPin  = ()=><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
const IcPhone= ()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 12a19.79 19.79 0 01-3.07-8.67A2 2 0 012 1.08h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/></svg>
const IcClock= ()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
const IcNav  = ()=><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="3 11 22 2 13 21 11 13 3 11"/></svg>

function getDistance(lat1,lng1,lat2,lng2){
  const R=6371,dLat=(lat2-lat1)*Math.PI/180,dLng=(lng2-lng1)*Math.PI/180
  const a=Math.sin(dLat/2)**2+Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
  return (R*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a))).toFixed(1)
}

function FlyTo({center}){
  const map=useMap()
  useEffect(()=>{ if(center) map.flyTo(center,14,{duration:1}) },[center])
  return null
}

export default function Stores() {
  const [stores, setStores]   = useState([])
  const [loading, setLoading] = useState(true)
  const [userLoc, setUserLoc] = useState(null)
  const [selected, setSelected]= useState(null)
  const [view, setView]       = useState('split') // split | map | list
  const [flyTo, setFlyTo]     = useState(null)

  useEffect(()=>{
    getStores().then(r=>{
      const list=r.data?.stores||r.data||[]
      setStores(list)
    }).finally(()=>setLoading(false))
    navigator.geolocation?.getCurrentPosition(
      p=>setUserLoc({lat:p.coords.latitude,lng:p.coords.longitude}),()=>{}
    )
  },[])

  const storesWithDist=stores.map(s=>({
    ...s, distance: userLoc ? getDistance(userLoc.lat,userLoc.lng,s.lat,s.lng) : null
  })).sort((a,b)=>(a.distance??999)-(b.distance??999))

  const mapCenter=storesWithDist[0]?[storesWithDist[0].lat,storesWithDist[0].lng]:[11.0168,76.9558]

  if(loading) return <div className="page"><div className="loading-screen"><div className="spinner"/><span>Locating stores…</span></div></div>

  const handleStoreClick=(s,i)=>{
    setSelected(i)
    setFlyTo([s.lat,s.lng])
    if(view==='list') setView('split')
  }

  return (
    <div className="page" style={{ paddingBottom:'clamp(24px,4vw,48px)' }}>
      <div className="animate-up">
        <h1 className="page-title">Find a Store</h1>
        <p className="page-subtitle">{storesWithDist.length} Savomart stores near you{userLoc?' — sorted by distance':''}</p>
      </div>

      {/* View toggle */}
      <div style={{ display:'flex', gap:8, marginBottom:20, alignItems:'center', flexWrap:'wrap' }} className="animate-up-1">
        {[['split','Split'],['map','🗺 Map'],['list','📋 List']].map(([v,l])=>(
          <button key={v} className={`filter-tab${view===v?' active':''}`} onClick={()=>setView(v)}>{l}</button>
        ))}
        {userLoc && (
          <span style={{ marginLeft:'auto', background:'#f0fdf4', color:'#166534', border:'1px solid #bbf7d0', padding:'6px 14px', borderRadius:999, fontSize:'0.8rem', fontWeight:600, display:'flex', alignItems:'center', gap:5 }}>
            <span style={{ width:7,height:7,borderRadius:'50%',background:'#22c55e',display:'inline-block' }}/>
            Location detected
=======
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
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
          </span>
        )}
      </div>

<<<<<<< HEAD
      {/* Nearest banner */}
      {userLoc && storesWithDist[0] && (
        <div className="animate-up-2" style={{ background:'linear-gradient(135deg,#fdf6fe,#f3e8ff)', border:'1px solid var(--border-hard)', borderRadius:'var(--r-lg)', padding:'16px 20px', marginBottom:20, display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:12 }}>
          <div style={{ display:'flex', alignItems:'center', gap:12 }}>
            <div style={{ width:40,height:40,background:'var(--purple)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',color:'var(--yellow)' }}><IcNav/></div>
            <div>
              <p style={{ fontSize:'0.75rem', color:'var(--ink-40)', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.5px' }}>Nearest Store</p>
              <p style={{ fontWeight:700, color:'var(--purple-dark)', fontSize:'1rem' }}>{storesWithDist[0].name}</p>
            </div>
          </div>
          <div style={{ textAlign:'right' }}>
            <span style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'1.5rem', color:'var(--purple)' }}>{storesWithDist[0].distance}</span>
            <span style={{ color:'var(--ink-40)', fontSize:'0.85rem' }}> km away</span>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="animate-up-3" style={{
        display: view==='split' ? 'grid' : 'block',
        gridTemplateColumns: view==='split' ? '340px 1fr' : undefined,
        gap: 16, alignItems:'start',
      }}>
        {/* List panel */}
        {view !== 'map' && (
          <div style={{ display:'flex', flexDirection:'column', gap:10, maxHeight: view==='split'?'70vh':'auto', overflowY: view==='split'?'auto':'visible', paddingRight: view==='split'?4:0 }}>
            {storesWithDist.map((s,i)=>(
              <div key={i} onClick={()=>handleStoreClick(s,i)} style={{
                background:'var(--surface)',
                border: selected===i ? '2px solid var(--purple)' : '1px solid var(--border)',
                borderRadius:'var(--r-lg)', padding:'16px 18px',
                cursor:'pointer',
                boxShadow: selected===i ? 'var(--sh-md)' : 'var(--sh-sm)',
                transform: selected===i ? 'scale(1.01)' : 'none',
                transition:'all 0.2s var(--ease-out)',
              }}>
                <div style={{ display:'flex', alignItems:'flex-start', gap:12, marginBottom:10 }}>
                  <div style={{ width:36,height:36,background:selected===i?'var(--purple)':'var(--purple-pale)',borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,color:selected===i?'var(--yellow)':'var(--purple)',transition:'all 0.2s' }}>
                    <IcPin/>
                  </div>
                  <div style={{ flex:1,minWidth:0 }}>
                    <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                      <h3 style={{ fontWeight:700, fontSize:'0.95rem', color:'var(--ink)', lineHeight:1.3 }}>{s.name}</h3>
                      {i===0&&userLoc&&<span className="chip chip-yellow" style={{ fontSize:'0.65rem' }}>Nearest</span>}
                    </div>
                    <p style={{ fontSize:'0.8rem', color:'var(--ink-40)', marginTop:3, lineHeight:1.4 }}>{s.address}</p>
                  </div>
                  {s.distance&&<span style={{ fontFamily:'Playfair Display,serif', fontWeight:800, fontSize:'1rem', color:'var(--purple)', flexShrink:0 }}>{s.distance}<span style={{ fontSize:'0.7rem', fontFamily:'var(--font-sans)', fontWeight:500, color:'var(--ink-40)' }}>km</span></span>}
                </div>
                <div style={{ display:'flex', gap:16, flexWrap:'wrap' }}>
                  {s.phone&&<span style={{ display:'flex',alignItems:'center',gap:5,fontSize:'0.78rem',color:'var(--ink-40)' }}><IcPhone/>{s.phone}</span>}
                  {s.hours&&<span style={{ display:'flex',alignItems:'center',gap:5,fontSize:'0.78rem',color:'var(--ink-40)' }}><IcClock/>{s.hours}</span>}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Map panel */}
        {view !== 'list' && (
          <div style={{ borderRadius:'var(--r-xl)', overflow:'hidden', boxShadow:'var(--sh-lg)', height: view==='split'?'70vh':'500px', position:'sticky', top:80 }}>
            <MapContainer center={mapCenter} zoom={11} style={{ height:'100%',width:'100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='© OpenStreetMap' />
              {storesWithDist.map((s,i)=>(
                <Marker key={i} position={[s.lat,s.lng]} icon={purpleIcon} eventHandlers={{ click:()=>setSelected(i) }}>
                  <Popup>
                    <div style={{ fontFamily:'Plus Jakarta Sans,sans-serif', minWidth:180, padding:'4px 0' }}>
                      <strong style={{ color:'#782B90', display:'block', marginBottom:5, fontSize:'0.95rem' }}>{s.name}</strong>
                      <p style={{ margin:'3px 0', fontSize:'0.8rem', color:'#555' }}>{s.address}</p>
                      {s.hours&&<p style={{ fontSize:'0.78rem', color:'#777', marginTop:3 }}>⏰ {s.hours}</p>}
                      {s.distance&&<p style={{ fontSize:'0.8rem', color:'#782B90', fontWeight:700, marginTop:5 }}>📍 {s.distance} km away</p>}
                    </div>
                  </Popup>
                </Marker>
              ))}
              {flyTo&&<FlyTo center={flyTo}/>}
            </MapContainer>
          </div>
        )}
      </div>
=======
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
>>>>>>> f36e0774dca8c6c956a2ab447ff2c0d44f80fff8
    </div>
  )
}

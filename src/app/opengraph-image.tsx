import { ImageResponse } from 'next/og'

export const alt = 'Gilbert Ayoku · Co-founder & CTO of LearnTechNow'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      width: '100%', height: '100%', backgroundColor: '#0B2545', color: '#F8FAFC', padding: 90,
      borderBottom: '14px solid #0E7C86',
    }}>
      <div style={{ display: 'flex', fontSize: 26, color: '#A4E4DD' }}>GILBERT AYOKU</div>
      <div style={{ display: 'flex', fontSize: 70, fontWeight: 700, marginTop: 32, lineHeight: 1.1 }}>
        I build systems that turn learning into results.
      </div>
      <div style={{ display: 'flex', fontSize: 30, marginTop: 36 }}>Co-founder &amp; CTO of LearnTechNow</div>
    </div>,
    size,
  )
}

import { ImageResponse } from 'next/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    <div style={{
      display: 'flex', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center',
      background: '#0B2545', color: '#F8FAFC', fontSize: 27, fontWeight: 700, borderRadius: 12,
    }}>GA</div>,
    size,
  )
}

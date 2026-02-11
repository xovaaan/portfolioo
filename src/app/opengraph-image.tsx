import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export const alt = 'Samiul Basir - AI Product Builder';
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: 'linear-gradient(to bottom right, #000000, #111111)',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          color: 'white',
          position: 'relative',
        }}
      >
        {/* Background Grid */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage:
              'linear-gradient(to right, #222 1px, transparent 1px), linear-gradient(to bottom, #222 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            opacity: 0.2,
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 'bold',
              background: 'linear-gradient(to right, #fff, #888)',
              backgroundClip: 'text',
              color: 'transparent',
              marginBottom: 20,
            }}
          >
            Samiul Basir
          </div>
          <div
            style={{
              fontSize: 32,
              color: '#888',
              letterSpacing: '0.05em',
            }}
          >
            AI PRODUCT BUILDER
          </div>
          <div
            style={{
              marginTop: 40,
              display: 'flex',
              alignItems: 'center',
              background: 'rgba(255,255,255,0.1)',
              padding: '10px 20px',
              borderRadius: 50,
              border: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: '#22c55e',
                marginRight: 10,
              }}
            />
            <div style={{ fontSize: 20, color: '#ccc' }}>CEO @ Formzed</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

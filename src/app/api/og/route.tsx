import { ImageResponse } from 'next/og';

export const runtime = 'edge';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const title = searchParams.get('title') || 'Foresee Embodied Intelligence';

    return new ImageResponse(
      (
        <div
          style={{
            height: '100%',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'white',
            position: 'relative',
          }}
        >
          {/* Intelligence Line SVG */}
          <svg
            width="400"
            height="400"
            viewBox="0 0 600 600"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: 0.15,
            }}
          >
            <defs>
              <linearGradient id="ogGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#002B5B" />
                <stop offset="100%" stopColor="#FFA552" />
              </linearGradient>
            </defs>
            <path
              d="M 50 300 Q 150 100, 300 300 T 550 300"
              fill="none"
              stroke="url(#ogGradient)"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <circle cx="300" cy="300" r="12" fill="#FFA552" />
          </svg>

          {/* Text Content */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '80px',
              textAlign: 'center',
              zIndex: 10,
            }}
          >
            <h1
              style={{
                fontSize: '72px',
                fontWeight: 'bold',
                color: '#002B5B',
                marginBottom: '24px',
                lineHeight: 1.2,
              }}
            >
              {title}
            </h1>
            <p
              style={{
                fontSize: '32px',
                color: '#64748b',
                marginTop: 0,
              }}
            >
              Foresee the Future, Act with Intelligence
            </p>
            <p
              style={{
                fontSize: '28px',
                color: '#94a3b8',
                marginTop: '12px',
              }}
            >
              预见未来，智行当下
            </p>
          </div>

          {/* Bottom Accent */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '8px',
              background: 'linear-gradient(to right, #002B5B, #FFA552)',
            }}
          />
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: unknown) {
    console.error(e);
    return new Response('Failed to generate OG image', { status: 500 });
  }
}

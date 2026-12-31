import { ImageResponse } from 'next/og';

export const alt = 'Archive — Learning Notes, Research & Projects';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#000000',
        color: '#ffffff',
        padding: '64px',
        border: '1px solid #262626',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 18,
          letterSpacing: '0.08em',
          color: '#a3a3a3',
          fontFamily: 'monospace',
        }}
      >
        <span>Archive</span>
        <span>Learning · Building · Exploring</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '920px' }}>
        <div style={{ fontSize: 60, lineHeight: 1.1, fontWeight: 600 }}>
          Learning in the open. Building what I love.
        </div>
        <div style={{ fontSize: 26, color: '#a3a3a3', lineHeight: 1.4 }}>
          Notes, experiments, and projects from my journey across science and engineering.
        </div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          borderTop: '1px solid #262626',
          paddingTop: '24px',
          fontSize: 16,
          color: '#a3a3a3',
          fontFamily: 'monospace',
        }}
      >
        <span>Personal notebook &amp; project log</span>
        <span>Journal · Research · Projects</span>
      </div>
    </div>,
    { ...size }
  );
}

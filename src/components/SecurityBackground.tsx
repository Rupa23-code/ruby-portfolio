import type { SecurityMode } from '../data/portfolioData';

interface SecurityBackgroundProps {
  mode: SecurityMode;
}

export function SecurityBackground({ mode }: SecurityBackgroundProps) {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="cyber-grid-bg absolute inset-0 opacity-85" />

      <div
        className="absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full blur-[140px] transition-colors duration-500"
        style={{
          backgroundColor:
            mode === 'red' ? 'rgba(181, 31, 58, 0.22)' : 'rgba(71, 133, 217, 0.16)',
        }}
      />

      <div
        className="absolute bottom-[-12rem] left-[-8%] h-[440px] w-[440px] rounded-full blur-[130px] transition-colors duration-500"
        style={{
          backgroundColor:
            mode === 'red' ? 'rgba(58, 13, 25, 0.48)' : 'rgba(20, 38, 65, 0.10)',
        }}
      />

      <div
        className="scan-beam absolute inset-x-0 h-[1px]"
        style={{
          background:
            mode === 'red'
              ? 'linear-gradient(90deg, transparent 0%, rgba(229,57,80,0.45) 50%, transparent 100%)'
              : 'linear-gradient(90deg, transparent 0%, rgba(36,87,166,0.32) 50%, transparent 100%)',
        }}
      />

      {/* Quiet architectural perimeter crosshairs & hex markers on wide viewports */}
      <div
        className="hidden xl:block font-mono text-[10px] tracking-[0.22em] select-none"
        style={{ color: 'var(--text-secondary)', opacity: 0.28 }}
      >
        <span className="fixed top-24 left-6">+ 0x4F // SURFACE</span>
        <span className="fixed top-24 right-6">SEC-NODE · 443 +</span>
        <span className="fixed bottom-8 left-6">+ AES-256-GCM</span>
        <span className="fixed bottom-8 right-6">AUTH-SCOPE · RG +</span>
      </div>
    </div>
  );
}

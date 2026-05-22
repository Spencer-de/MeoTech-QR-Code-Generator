interface PhoneMockupProps {
  children: React.ReactNode;
}

export const PhoneMockup = ({ children }: PhoneMockupProps) => (
  <div className="shrink-0" style={{ width: 280 }}>
    <div className="relative mx-auto" style={{ width: 260, height: 530 }}>
      <div
        className="absolute inset-0 rounded-[52px] shadow-2xl"
        style={{ background: 'linear-gradient(160deg, #3d3d3d 0%, #1a1a1a 100%)' }}
      >
        <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[72px] h-[24px] bg-black rounded-full z-20" />
        <div className="absolute inset-[3px] rounded-[50px] bg-gray-900">
          <div className="absolute inset-[2px] rounded-[48px] bg-white overflow-hidden">
            {children}
          </div>
        </div>
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-20 h-1 bg-gray-600 rounded-full" />
      </div>
      <div className="absolute rounded-r-sm" style={{ right: -2, top: 108, width: 3, height: 56, background: '#454545' }} />
      <div className="absolute rounded-l-sm" style={{ left: -2, top: 72, width: 3, height: 24, background: '#454545' }} />
      <div className="absolute rounded-l-sm" style={{ left: -2, top: 108, width: 3, height: 40, background: '#454545' }} />
      <div className="absolute rounded-l-sm" style={{ left: -2, top: 156, width: 3, height: 40, background: '#454545' }} />
    </div>
  </div>
);

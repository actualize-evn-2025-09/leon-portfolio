interface CRTOverlayProps {
  isActive: boolean;
}

export function CRTOverlay({ isActive }: CRTOverlayProps) {
  if (!isActive) return null;

  return (
    <>
      <div className="crt-scanlines pointer-events-none fixed inset-0 z-50" />
      <div className="crt-flicker pointer-events-none fixed inset-0 z-50" />
    </>
  );
}

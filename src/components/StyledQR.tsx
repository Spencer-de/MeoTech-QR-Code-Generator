import { useRef, useEffect } from 'react';
import QRCodeStyling from 'qr-code-styling';
import type { DotType, CornerDotType, CornerSquareType } from 'qr-code-styling';

export type FrameStyle = 'none' | 'solid' | 'rounded' | 'double' | 'shadow';

export interface StyledQROptions {
  value: string;
  size: number;
  foreground: string;
  background: string;
  dotType: DotType;
  cornerSquareType: CornerSquareType;
  cornerDotType: CornerDotType;
  frameStyle: FrameStyle;
  logoUrl?: string;
}

const frameClasses: Record<FrameStyle, string> = {
  none: '',
  solid: 'p-2 border-2 border-gray-800 rounded-none',
  rounded: 'p-2 border-2 border-gray-800 rounded-2xl',
  double: 'p-2 border-4 border-gray-800 shadow-[0_0_0_2px_white,0_0_0_4px_#000] rounded-none',
  shadow: 'p-2 shadow-[0_8px_24px_rgba(0,0,0,0.15)] rounded-none',
};

interface StyledQRProps {
  options: StyledQROptions;
}

export const StyledQR = ({ options }: StyledQRProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const qrRef = useRef<QRCodeStyling | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    if (!qrRef.current) {
      qrRef.current = new QRCodeStyling({
        width: options.size,
        height: options.size,
        data: options.value,
        dotsOptions: { type: options.dotType, color: options.foreground },
        cornersSquareOptions: { type: options.cornerSquareType, color: options.foreground },
        cornersDotOptions: { type: options.cornerDotType, color: options.foreground },
        backgroundOptions: { color: options.background },
        image: options.logoUrl,
        imageOptions: { hideBackgroundDots: true, imageSize: 0.4 },
        qrOptions: { errorCorrectionLevel: 'M' },
      });
      qrRef.current.append(ref.current);
    } else {
      qrRef.current.update({
        width: options.size,
        height: options.size,
        data: options.value,
        dotsOptions: { type: options.dotType, color: options.foreground },
        cornersSquareOptions: { type: options.cornerSquareType, color: options.foreground },
        cornersDotOptions: { type: options.cornerDotType, color: options.foreground },
        backgroundOptions: { color: options.background },
        image: options.logoUrl,
        imageOptions: { hideBackgroundDots: true, imageSize: 0.4 },
      });
    }
  }, [options]);

  useEffect(() => {
    const el = ref.current;
    return () => {
      if (qrRef.current && el) {
        el.innerHTML = '';
        qrRef.current = null;
      }
    };
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className={frameClasses[options.frameStyle]}>
        <div ref={ref} />
      </div>
    </div>
  );
};

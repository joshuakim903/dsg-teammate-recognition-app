// QR Code Component for TV display
'use client';

import { useEffect, useRef } from 'react';

interface QRCodeProps {
  url: string;
  size?: number;
}

// Simple QR code generator using a public API
// In production, you'd use a proper library like qrcode.react
export function QRCode({ url, size = 120 }: QRCodeProps) {
  const encodedUrl = encodeURIComponent(url);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedUrl}&bgcolor=ffffff&color=000000&margin=0`;
  
  return (
    <div className="bg-white p-3 rounded-xl shadow-lg inline-block">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img 
        src={qrUrl} 
        alt="Scan to give kudos" 
        width={size}
        height={size}
        className="block"
      />
    </div>
  );
}

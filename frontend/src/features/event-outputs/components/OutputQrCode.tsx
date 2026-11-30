import { QRCodeSVG } from "qrcode.react";

interface Props {
  value: string;
}

export default function OutputQrCode({ value }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-lg border p-4">
      <QRCodeSVG
        value={value}
        size={220}
        level="H"
        bgColor="#ffffff"
        fgColor="#000000"
      />

      <div className="text-center">
        <p className="font-medium">Scan to view your photos!</p>
        <p className="text-muted-foreground text-sm">
          Scan this QR code with your phone to view and download your output.
        </p>
      </div>
    </div>
  );
}

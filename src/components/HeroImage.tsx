'use client';

export default function HeroImage() {
  return (
    <img
      src="/rocket.png"
      alt="Uniquiz rocket"
      className="max-h-120 w-auto object-contain"
      onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = 'none'; }}
    />
  );
}

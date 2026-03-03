export default function HexaSection() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <img src="/hexa.png" alt="" className="w-full h-[20%] object-cover" />
      {/* Top + bottom fade into dark background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 25%, rgba(0,0,0,0) 75%, rgba(0,0,0,1) 100%)",
        }}
      />
    </div>
  );
}

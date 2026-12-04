export default function GlassBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-gradient-to-b from-olive-950 via-olive-800 to-olive-900"
    >
      <div className="absolute -left-32 top-[-10%] h-[34rem] w-[34rem] rounded-full bg-olive-600/40 blur-[120px] animate-float-slow" />
      <div className="absolute right-[-12%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-gold/25 blur-[110px] animate-float-slower" />
      <div className="absolute bottom-[5%] left-[25%] h-[30rem] w-[30rem] rounded-full bg-beige/15 blur-[130px] animate-float-slow" />
      <div className="absolute left-[10%] top-[45%] h-[20rem] w-[20rem] rounded-full bg-olive-500/30 blur-[100px] animate-float-slower" />
      <div
        className="absolute inset-0 opacity-[0.35] mix-blend-soft-light"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 30%, rgba(245,240,232,0.25) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(200,185,122,0.2) 0%, transparent 40%)',
        }}
      />
    </div>
  );
}

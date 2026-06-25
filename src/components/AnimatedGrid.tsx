'use client';

export default function AnimatedGrid() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20"></div>
      
      {/* Animated glowing lines */}
      <div className="absolute inset-0 flex justify-between w-full h-full opacity-30">
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-neon-cyan to-transparent animate-[line-move_8s_linear_infinite]" style={{ animationDelay: '0s' }}></div>
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-neon-blue to-transparent animate-[line-move_12s_linear_infinite]" style={{ animationDelay: '2s' }}></div>
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-neon-purple to-transparent animate-[line-move_10s_linear_infinite]" style={{ animationDelay: '5s' }}></div>
        <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-neon-cyan to-transparent animate-[line-move_15s_linear_infinite]" style={{ animationDelay: '1s' }}></div>
      </div>
    </div>
  );
}

const swatchClass = 'grid place-items-center';

export default function ThemePreview({ palette, className = '' }) {
  const button = { background: palette.buttonColor };
  const board = { background: palette.boardColor };

  return (
    <div className={`[container-type:inline-size] ${className}`}>
      <div className="grid aspect-[4/3] grid-cols-3 grid-rows-6 overflow-hidden rounded-[14px] border border-black/10 leading-[1.2] shadow-[0_28px_80px_-48px_rgba(23,25,21,.5)]" style={{ background: palette.backgroundColor, color: palette.fontColor }}>
        <div className="col-start-1 row-start-1 grid grid-cols-3 text-[5.4cqw] font-medium" style={board}>
          <span className={swatchClass}>O</span>
          <span className={swatchClass}>O</span>
          <span className={swatchClass} style={button}>O</span>
        </div>

        <div className="col-start-1 row-start-2 grid place-items-center text-[6.2cqw] font-bold tracking-[-.04em]" style={{ background: palette.logoBackgroundColor, color: palette.logoColor }}>
          csTimer
        </div>

        <div className="col-start-1 row-start-3 grid grid-cols-3 text-[5.4cqw] font-medium">
          <span className={swatchClass} style={button}>O</span>
          <span className={swatchClass}>O</span>
          <span className={swatchClass}>O</span>
        </div>

        <div className="col-span-2 col-start-2 row-span-2 row-start-1 flex items-center justify-center gap-[3.8cqw] text-[5.6cqw] font-medium" style={board}>
          <span>U</span><span>R</span><span>F</span><span>D</span><span>L</span><span>B</span>
        </div>

        <div className="col-start-1 row-span-3 row-start-4 flex flex-col items-center justify-center gap-[3.5cqw] text-[5.8cqw] font-medium" style={{ ...board, color: palette.pbColor }}>
          <span>XXxXX</span><span>XXxXX</span>
        </div>

        <div className="col-span-2 col-start-2 row-span-4 row-start-3 flex flex-col items-center justify-center gap-[3.5cqw] whitespace-nowrap">
          <div className="timer text-[13cqw] leading-none">0.00</div>
          <div className="flex flex-col gap-[2.5cqw] text-center font-mono text-[6cqw]" style={{ color: palette.linkColor }}>
            <span>ao5: xx.xx</span><span>ao12: xx.xx</span>
          </div>
        </div>
      </div>
    </div>
  );
}

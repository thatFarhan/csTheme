const swatchClass = 'grid place-items-center';

export default function ThemeCard({ theme }) {
  const { fontColor, backgroundColor, boardColor, buttonColor, linkColor, logoColor, logoBackgroundColor, pbColor } = theme.palette;
  const button = { background: buttonColor };
  const board = { background: boardColor };

  return (
    <article className="theme-card overflow-hidden rounded-[13px] border border-[#e7e5de] bg-white p-2.5">
      <div className="[container-type:inline-size]">
        <div className="grid aspect-[4/3] grid-cols-3 grid-rows-6 overflow-hidden rounded-[7px] border border-black/10 leading-[1.2]" style={{ background: backgroundColor, color: fontColor }}>
          <div className="col-start-1 row-start-1 grid grid-cols-3 text-[5.4cqw] font-medium" style={board}>
            <span className={swatchClass}>O</span>
            <span className={swatchClass}>O</span>
            <span className={swatchClass} style={button}>O</span>
          </div>

          <div className="col-start-1 row-start-2 grid place-items-center text-[6.2cqw] font-bold tracking-[-.04em]" style={{ background: logoBackgroundColor, color: logoColor }}>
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

          <div className="col-start-1 row-span-3 row-start-4 flex flex-col items-center justify-center gap-[3.5cqw] text-[5.8cqw] font-medium" style={{ ...board, color: pbColor }}>
            <span>XXxXX</span><span>XXxXX</span>
          </div>

          <div className="col-span-2 col-start-2 row-span-4 row-start-3 flex flex-col items-center justify-center gap-[3.5cqw] whitespace-nowrap">
            <div className="timer text-[13cqw] leading-none">0.00</div>
            <div className="flex flex-col gap-[2.5cqw] text-center font-mono text-[6cqw]" style={{ color: linkColor }}>
              <span>ao5: xx.xx</span><span>ao12: xx.xx</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-1 pb-0.5 pt-3">
        <div>
          <h3 className="text-[12px] font-semibold tracking-[-.1px]">{theme.name}</h3>
          <p className="mt-0.5 text-[10px] text-[#93948b]">csTimer color scheme</p>
        </div>
        <span className="rounded-full bg-[#f1f0eb] px-2.5 py-1 text-[9px] font-semibold text-[#707268]">{theme.tag}</span>
      </div>
    </article>
  );
}

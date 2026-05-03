'use client';

interface Props {
  index: number;
  value: string;
  onChange: (val: string) => void;
  onRemove: () => void;
  canRemove: boolean;
}

export default function SceneInput({ index, value, onChange, onRemove, canRemove }: Props) {
  return (
    <div className="relative group">
      <div className="flex items-start gap-3">
        <span className="mt-3 text-[10px] text-white/25 tracking-widest flex-shrink-0 w-6 text-right">
          {index + 1}
        </span>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={`장면 ${index + 1} — 이 순간을 기억나는 대로 적어주세요`}
          rows={4}
          className="w-full resize-none text-sm leading-relaxed text-white/75 placeholder-white/20 border-b border-white/10 focus:border-white/30 transition-colors py-2 px-0 bg-transparent"
          style={{ fontFamily: "'Noto Serif KR', serif" }}
        />
        {canRemove && (
          <button
            onClick={onRemove}
            className="mt-3 text-white/15 hover:text-red-300/60 transition-colors text-xs flex-shrink-0"
          >
            ✕
          </button>
        )}
      </div>
    </div>
  );
}

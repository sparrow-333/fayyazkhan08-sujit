import { useRef, useCallback, useEffect, useState } from 'react';

/**
 * Dual-handle range slider.
 * Props:
 *   min        {number}   absolute minimum (default 250)
 *   max        {number}   absolute maximum (default 5000)
 *   value      {{ min: number, max: number }}
 *   onChange   (value: { min, max }) => void
 *   step       {number}   (default 50)
 *   prefix     {string}   currency symbol (default '₹')
 */
export default function PriceRangeSlider({
  min = 250,
  max = 5000,
  value,
  onChange,
  step = 50,
  prefix = '₹',
}) {
  const rangeRef  = useRef(null);
  const isDragging = useRef(null); // 'min' | 'max' | null

  const clamp   = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const toPercent = (v) => ((v - min) / (max - min)) * 100;

  const posToValue = useCallback(
    (clientX) => {
      if (!rangeRef.current) return min;
      const { left, width } = rangeRef.current.getBoundingClientRect();
      const ratio = clamp((clientX - left) / width, 0, 1);
      const raw   = min + ratio * (max - min);
      return Math.round(raw / step) * step;
    },
    [min, max, step]
  );

  const handleTrackPointerDown = (e) => {
    const v   = posToValue(e.clientX);
    const mid = (value.min + value.max) / 2;
    isDragging.current = v <= mid ? 'min' : 'max';
    update(isDragging.current, v);
    rangeRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    update(isDragging.current, posToValue(e.clientX));
  };

  const handlePointerUp = () => {
    isDragging.current = null;
  };

  const update = (handle, v) => {
    if (handle === 'min') {
      onChange({ min: clamp(v, min, value.max - step), max: value.max });
    } else {
      onChange({ min: value.min, max: clamp(v, value.min + step, max) });
    }
  };

  const minPct = toPercent(value.min);
  const maxPct = toPercent(value.max);

  const thumbClass =
    'absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-white border-2 border-orange-500 shadow-md cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-orange-300 transition-shadow hover:shadow-lg z-10';

  return (
    <div className="w-full select-none">
      {/* Value display */}
      <div className="flex justify-between text-sm font-semibold text-gray-800 mb-3">
        <span className="bg-orange-50 text-orange-600 px-2.5 py-1 rounded-lg">
          {prefix}{value.min.toLocaleString('en-IN')}
        </span>
        <span className="text-gray-400 text-xs self-center">to</span>
        <span className="bg-orange-50 text-orange-600 px-2.5 py-1 rounded-lg">
          {value.max >= max ? `${prefix}${max.toLocaleString('en-IN')}+` : `${prefix}${value.max.toLocaleString('en-IN')}`}
        </span>
      </div>

      {/* Track */}
      <div
        ref={rangeRef}
        className="relative h-2 rounded-full bg-gray-200 cursor-pointer"
        onPointerDown={handleTrackPointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        {/* Active fill */}
        <div
          className="absolute h-full rounded-full bg-gradient-to-r from-orange-400 to-orange-500"
          style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
        />

        {/* Min thumb */}
        <button
          type="button"
          className={thumbClass}
          style={{ left: `${minPct}%` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            isDragging.current = 'min';
            rangeRef.current.setPointerCapture(e.pointerId);
          }}
          aria-label="Minimum price"
          aria-valuenow={value.min}
          aria-valuemin={min}
          aria-valuemax={value.max}
        />

        {/* Max thumb */}
        <button
          type="button"
          className={thumbClass}
          style={{ left: `${maxPct}%` }}
          onPointerDown={(e) => {
            e.stopPropagation();
            isDragging.current = 'max';
            rangeRef.current.setPointerCapture(e.pointerId);
          }}
          aria-label="Maximum price"
          aria-valuenow={value.max}
          aria-valuemin={value.min}
          aria-valuemax={max}
        />
      </div>

      {/* Min / max labels */}
      <div className="flex justify-between text-xs text-gray-400 mt-2">
        <span>{prefix}{min.toLocaleString('en-IN')}</span>
        <span>{prefix}{max.toLocaleString('en-IN')}+</span>
      </div>
    </div>
  );
}
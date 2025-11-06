// components/InputBar.jsx
import React from "react";
import { ArrowRightIcon } from "@heroicons/react/24/solid";

export default function InputBar({ value, onChange, onSend, disabled }) {
  return (
    <div className="input-wrap w-full px-4 py-3 border-t border-gray-200 bg-white">
      <div className="input flex items-center gap-3 max-w-3xl mx-auto">
        <textarea
          placeholder="Describe the problem or product... (e.g. Build a food recipe app)"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={1}
          className="flex-1 resize-none outline-none bg-gray-50 rounded-lg px-3 py-2 text-sm leading-relaxed max-h-32 overflow-y-auto scrollbar-hide"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSend();
            }
          }}
        />
        <button
          onClick={onSend}
          className="btn-send flex items-center justify-center bg-blue-600 text-white text-lg font-bold w-10 h-10 rounded-full hover:bg-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"

          disabled={disabled}
          aria-label="Send"
        >
          <span className="text-xl font-bold">{">"}</span>

        </button>
      </div>
    </div>
  );
}

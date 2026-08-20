"use client";

import { useEffect, useRef } from "react";
import { markdownishToHtml, htmlToPlainText } from "@/lib/richtext";

export default function RichTextArea({
  value,
  onChange,
  placeholder,
  minHeightClass = "min-h-[160px]",
}) {
  const ref = useRef(null);

  // Sinkron dari luar (misal reset form) — tapi jangan ganggu kalau lagi
  // difokus/diketik, biar kursor nggak lompat-lompat.
  useEffect(() => {
    if (!ref.current) return;
    if (document.activeElement === ref.current) return;
    const next = value || "";
    if (ref.current.innerHTML !== next) {
      ref.current.innerHTML = next;
    }
  }, [value]);

  const handlePaste = (e) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    const html = markdownishToHtml(text);

    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && ref.current) {
      const range = sel.getRangeAt(0);
      range.deleteContents();
      const fragment = range.createContextualFragment(html);
      const lastNode = fragment.lastChild;
      range.insertNode(fragment);
      if (lastNode) {
        range.setStartAfter(lastNode);
        range.collapse(true);
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } else if (ref.current) {
      ref.current.innerHTML += html;
    }

    onChange(ref.current.innerHTML);
  };

  const handleInput = () => {
    onChange(ref.current.innerHTML);
  };

  const isEmpty = htmlToPlainText(value).length === 0;

  return (
    <div className="relative">
      {isEmpty && placeholder && (
        <span className="absolute top-2.5 left-4 text-sm text-ink-soft dark:text-ink-darksoft pointer-events-none select-none">
          {placeholder}
        </span>
      )}
      <div
        ref={ref}
        contentEditable
        suppressContentEditableWarning
        onPaste={handlePaste}
        onInput={handleInput}
        className={`textarea-field rich-content ${minHeightClass} overflow-y-auto`}
      />
    </div>
  );
}

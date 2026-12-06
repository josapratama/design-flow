import React, { useEffect, useRef } from "react";
import { DesignElement } from "../types";
import { getFontFamilyStyle } from "../utils/fontLoader";

interface InlineTextEditorProps {
  element: DesignElement;
  onSave: (newContent: string) => void;
  onCancel: () => void;
}

export const InlineTextEditor: React.FC<InlineTextEditorProps> = ({
  element,
  onSave,
  onCancel,
}) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const cancelledRef = useRef(false);
  const initialContent = element.content ?? "";

  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;

    // Focus immediately
    el.focus();

    // Set cursor position to the end of the text
    const sel = window.getSelection();
    if (sel) {
      try {
        const range = document.createRange();
        range.selectNodeContents(el);
        range.collapse(false);
        sel.removeAllRanges();
        sel.addRange(range);
      } catch {
        // Fallback if browser selection fails
      }
    }
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    // Stop propagation so global canvas listeners (delete element, space pan, arrow keys) don't fire
    e.stopPropagation();

    if (e.key === "Escape") {
      e.preventDefault();
      cancelledRef.current = true;
      onCancel();
      return;
    }

    // For single-line elements (heading, button, badge), Enter without shift saves and finishes
    if (
      e.key === "Enter" &&
      !e.shiftKey &&
      element.type !== "text" &&
      element.type !== "quote"
    ) {
      e.preventDefault();
      const text = getElementText(editorRef.current);
      onSave(text);
    }
  };

  const handleBlur = () => {
    if (cancelledRef.current) return;
    const text = getElementText(editorRef.current);
    onSave(text);
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text/plain");
    // Insert clean plain text without formatted HTML tags
    if (document.queryCommandSupported && document.queryCommandSupported("insertText")) {
      document.execCommand("insertText", false, text);
    } else {
      const selection = window.getSelection();
      if (!selection || !selection.rangeCount) return;
      selection.deleteFromDocument();
      selection.getRangeAt(0).insertNode(document.createTextNode(text));
    }
  };

  const getElementText = (el: HTMLDivElement | null): string => {
    if (!el) return "";
    return el.innerText ?? el.textContent ?? "";
  };

  const resolvedFontFamily = getFontFamilyStyle(element.fontFamily);

  const isButton = element.type === "button";
  const isBadge = element.type === "badge-shape";
  const isQuote = element.type === "quote";

  return (
    <div
      ref={editorRef}
      contentEditable
      suppressContentEditableWarning
      spellCheck={false}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      onPaste={handlePaste}
      className={`w-full h-full outline-none select-text df-canvas-inline-editor ${
        isButton
          ? "flex items-center justify-center font-medium"
          : isBadge
          ? "inline-flex items-center justify-center px-3 py-1 font-semibold rounded-full"
          : isQuote
          ? "flex flex-col justify-center border-l-4 border-indigo-500 pl-4 py-1"
          : "flex flex-col justify-center"
      }`}
      style={{
        fontFamily: resolvedFontFamily,
        color: element.color || (isQuote ? "#e2e8f0" : "#ffffff"),
        fontSize: `${
          element.fontSize ||
          (element.type === "heading" ? 36 : isButton ? 16 : isBadge ? 12 : 24)
        }px`,
        fontWeight:
          element.fontWeight === "extrabold"
            ? 800
            : element.fontWeight === "bold"
            ? 700
            : element.fontWeight === "semibold"
            ? 600
            : 400,
        fontStyle: element.fontStyle || (isQuote ? "italic" : undefined),
        textDecoration: element.textDecoration || undefined,
        textTransform: element.textTransform || undefined,
        textAlign: isButton || isBadge ? "center" : element.textAlign || "left",
        letterSpacing:
          element.letterSpacing !== undefined
            ? `${element.letterSpacing}px`
            : undefined,
        lineHeight:
          element.lineHeight !== undefined
            ? element.lineHeight
            : element.type === "heading"
            ? 1.2
            : 1.35,
        whiteSpace: "pre-wrap",
        wordBreak: "break-word",
        background: isButton
          ? element.fill || "#6366f1"
          : isBadge
          ? element.fill || "rgba(99, 102, 241, 0.2)"
          : element.fill && element.fill !== "transparent"
          ? element.fill
          : "transparent",
        backgroundColor: isButton
          ? element.fill || "#6366f1"
          : isBadge
          ? element.fill || "rgba(99, 102, 241, 0.2)"
          : element.fill && element.fill !== "transparent"
          ? element.fill
          : "transparent",
        borderRadius:
          element.borderRadius !== undefined
            ? `${element.borderRadius}px`
            : isButton
            ? "12px"
            : undefined,
        border: element.stroke
          ? `${element.strokeWidth || 1}px ${
              element.strokeDash === "dashed"
                ? "dashed"
                : element.strokeDash === "dotted"
                ? "dotted"
                : "solid"
            } ${element.stroke}`
          : isBadge
          ? "1px solid rgba(99, 102, 241, 0.4)"
          : isQuote
          ? undefined
          : "none",
        padding:
          (element.stroke && element.strokeWidth) ||
          (element.fill && element.fill !== "transparent")
            ? "4px 8px"
            : undefined,
        boxSizing: "border-box",
        outline: "none",
        boxShadow: "none",
        cursor: "text",
        caretColor: element.color || "#38bdf8",
      }}
    >
      {initialContent}
    </div>
  );
};

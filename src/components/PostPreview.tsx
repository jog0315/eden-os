"use client";

import { useState } from "react";

interface Props {
  content: string;
  onSave: (content: string) => Promise<void>;
  onClear: () => void;
}

export default function PostPreview({ content, onSave, onClear }: Props) {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await onSave(content);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl p-4 border border-gray-700">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-400">生成結果</h3>
        <button
          onClick={onClear}
          className="text-xs text-gray-500 hover:text-gray-300 transition-colors"
        >
          ✕ クリア
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg p-4 mb-4">
        <p className="text-white whitespace-pre-wrap leading-relaxed">
          {content}
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleCopy}
          className={`flex-1 py-2.5 rounded-lg font-medium text-sm transition-colors ${
            copied
              ? "bg-green-600 text-white"
              : "bg-gray-700 text-white hover:bg-gray-600"
          }`}
        >
          {copied ? "✓ コピーしました" : "📋 コピー"}
        </button>
        <button
          onClick={handleSave}
          disabled={saving}
          className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-medium text-sm py-2.5 rounded-lg transition-colors"
        >
          {saving ? "保存中..." : "💾 保存"}
        </button>
      </div>
    </div>
  );
}

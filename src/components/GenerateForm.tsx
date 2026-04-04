"use client";

import { useState } from "react";
import type { GenerateRequest } from "@/lib/types";

const GENRES = ["副業", "恋愛", "日常", "ビジネス", "健康", "お金", "自己啓発", "転職"];
const TARGETS = ["初心者", "男性", "女性", "20代", "30代", "会社員", "主婦", "学生"];
const TONES = ["共感", "煽り", "論理", "ユーモア", "感動", "辛口", "応援"];

interface Props {
  onGenerated: (content: string) => void;
}

export default function GenerateForm({ onGenerated }: Props) {
  const [genre, setGenre] = useState("");
  const [target, setTarget] = useState("");
  const [tone, setTone] = useState("");
  const [keyword, setKeyword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = async () => {
    if (!genre || !target || !tone) {
      setError("ジャンル・ターゲット・トーンをすべて選択してください");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const body: GenerateRequest = { genre, target, tone };
      if (keyword.trim()) body.keyword = keyword.trim();

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "生成に失敗しました");
      }

      const data = await res.json();
      onGenerated(data.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : "エラーが発生しました");
    } finally {
      setLoading(false);
    }
  };

  const SelectButtons = ({
    label,
    options,
    value,
    onChange,
  }: {
    label: string;
    options: string[];
    value: string;
    onChange: (v: string) => void;
  }) => (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onChange(opt)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              value === opt
                ? "bg-blue-600 text-white"
                : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="space-y-4">
      <SelectButtons
        label="📂 ジャンル"
        options={GENRES}
        value={genre}
        onChange={setGenre}
      />
      <SelectButtons
        label="🎯 ターゲット"
        options={TARGETS}
        value={target}
        onChange={setTarget}
      />
      <SelectButtons
        label="🎨 トーン"
        options={TONES}
        value={tone}
        onChange={setTone}
      />

      <div>
        <label className="block text-sm text-gray-400 mb-2">
          🔑 キーワード（任意）
        </label>
        <input
          type="text"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          placeholder="例：朝活、ChatGPT"
        />
      </div>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <button
        onClick={handleGenerate}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-800 disabled:cursor-not-allowed text-white font-bold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            生成中...
          </>
        ) : (
          "✨ 投稿を生成"
        )}
      </button>
    </div>
  );
}

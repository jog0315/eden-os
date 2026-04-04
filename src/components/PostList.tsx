"use client";

import { useState } from "react";
import type { Post } from "@/lib/types";

interface Props {
  posts: Post[];
  onUpdate: (id: string, updates: Partial<Post>) => Promise<void>;
}

const STATUS_LABELS: Record<string, { label: string; color: string }> = {
  draft: { label: "下書き", color: "bg-gray-600" },
  scheduled: { label: "予約済", color: "bg-amber-600" },
  posted: { label: "投稿済", color: "bg-green-600" },
};

export default function PostList({ posts, onUpdate }: Props) {
  const [schedulingId, setSchedulingId] = useState<string | null>(null);
  const [scheduleDate, setScheduleDate] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (content: string, id: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSchedule = async (id: string) => {
    if (!scheduleDate) return;
    await onUpdate(id, {
      status: "scheduled",
      scheduled_at: new Date(scheduleDate).toISOString(),
    });
    setSchedulingId(null);
    setScheduleDate("");
  };

  const handleMarkPosted = async (id: string) => {
    await onUpdate(id, { status: "posted" });
  };

  if (posts.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-4xl mb-3">📝</p>
        <p>保存された投稿はまだありません</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {posts.map((post) => {
        const statusInfo = STATUS_LABELS[post.status] || STATUS_LABELS.draft;
        return (
          <div
            key={post.id}
            className="bg-gray-800 rounded-xl p-4 border border-gray-700"
          >
            <div className="flex items-start justify-between mb-2">
              <span
                className={`${statusInfo.color} text-white text-xs px-2 py-0.5 rounded-full`}
              >
                {statusInfo.label}
              </span>
              <span className="text-xs text-gray-500">
                {new Date(post.created_at).toLocaleDateString("ja-JP")}
              </span>
            </div>

            <p className="text-white text-sm whitespace-pre-wrap leading-relaxed mb-3">
              {post.content}
            </p>

            {post.scheduled_at && post.status === "scheduled" && (
              <p className="text-xs text-amber-400 mb-3">
                📅 予約:{" "}
                {new Date(post.scheduled_at).toLocaleString("ja-JP")}
              </p>
            )}

            <div className="flex gap-2 flex-wrap">
              <button
                onClick={() => handleCopy(post.content, post.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  copiedId === post.id
                    ? "bg-green-600 text-white"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {copiedId === post.id ? "✓ コピー済" : "📋 コピー"}
              </button>

              {post.status === "draft" && (
                <button
                  onClick={() =>
                    setSchedulingId(
                      schedulingId === post.id ? null : post.id
                    )
                  }
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-600/20 text-amber-400 hover:bg-amber-600/30 transition-colors"
                >
                  📅 予約設定
                </button>
              )}

              {post.status === "scheduled" && (
                <button
                  onClick={() => handleMarkPosted(post.id)}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-green-600/20 text-green-400 hover:bg-green-600/30 transition-colors"
                >
                  ✓ 投稿済にする
                </button>
              )}
            </div>

            {schedulingId === post.id && (
              <div className="mt-3 flex gap-2 items-end">
                <div className="flex-1">
                  <label className="block text-xs text-gray-400 mb-1">
                    投稿日時
                  </label>
                  <input
                    type="datetime-local"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  onClick={() => handleSchedule(post.id)}
                  disabled={!scheduleDate}
                  className="px-4 py-2 bg-amber-600 hover:bg-amber-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white text-sm rounded-lg transition-colors"
                >
                  予約
                </button>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect, useState, useCallback } from "react";
import { createClient } from "@/lib/supabase-browser";
import type { Post } from "@/lib/types";
import GenerateForm from "@/components/GenerateForm";
import PostPreview from "@/components/PostPreview";
import PostList from "@/components/PostList";
import type { User } from "@supabase/supabase-js";

type Tab = "generate" | "posts";

export default function Home() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [generatedContent, setGeneratedContent] = useState("");
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<Tab>("generate");
  const [saveMessage, setSaveMessage] = useState("");
  const supabase = createClient();

  useEffect(() => {
    const checkUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      setUser(user);
      setLoading(false);
    };
    checkUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch("/api/posts");
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch (error) {
      console.error("Failed to fetch posts:", error);
    }
  }, []);

  useEffect(() => {
    if (user) {
      fetchPosts();
    }
  }, [user, fetchPosts]);

  const handleSave = async (content: string) => {
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, status: "draft" }),
      });

      if (!res.ok) throw new Error("保存に失敗しました");

      setSaveMessage("✓ 保存しました");
      setTimeout(() => setSaveMessage(""), 2000);
      fetchPosts();
    } catch (error) {
      console.error("Save error:", error);
      setSaveMessage("保存に失敗しました");
      setTimeout(() => setSaveMessage(""), 2000);
    }
  };

  const handleUpdatePost = async (id: string, updates: Partial<Post>) => {
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });

      if (!res.ok) throw new Error("更新に失敗しました");
      fetchPosts();
    } catch (error) {
      console.error("Update error:", error);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setPosts([]);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-2 border-blue-500 border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-3">
            𝕏 Post Generator
          </h1>
          <p className="text-gray-400 mb-8">
            AIでバズる投稿を自動生成・予約管理
          </p>
          <a
            href="/auth"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-8 py-3 rounded-lg transition-colors"
          >
            ログイン / 新規登録
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-gray-950/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-bold text-white">𝕏 Post Generator</h1>
          <button
            onClick={handleLogout}
            className="text-sm text-gray-400 hover:text-white transition-colors"
          >
            ログアウト
          </button>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="max-w-lg mx-auto px-4 pt-4">
        <div className="flex bg-gray-900 rounded-lg p-1 mb-4">
          <button
            onClick={() => setActiveTab("generate")}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "generate"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            ✨ 生成
          </button>
          <button
            onClick={() => {
              setActiveTab("posts");
              fetchPosts();
            }}
            className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
              activeTab === "posts"
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:text-white"
            }`}
          >
            📋 投稿一覧 ({posts.length})
          </button>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-lg mx-auto px-4 pb-8">
        {activeTab === "generate" && (
          <div className="space-y-4">
            <div className="bg-gray-900 rounded-2xl p-5 border border-gray-800">
              <GenerateForm onGenerated={setGeneratedContent} />
            </div>

            {generatedContent && (
              <PostPreview
                content={generatedContent}
                onSave={handleSave}
                onClear={() => setGeneratedContent("")}
              />
            )}

            {saveMessage && (
              <div className="text-center text-sm text-green-400 animate-pulse">
                {saveMessage}
              </div>
            )}
          </div>
        )}

        {activeTab === "posts" && (
          <PostList posts={posts} onUpdate={handleUpdatePost} />
        )}
      </main>
    </div>
  );
}

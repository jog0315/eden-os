import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(request: NextRequest) {
  try {
    const { genre, target, tone, keyword } = await request.json();

    if (!genre || !target || !tone) {
      return NextResponse.json(
        { error: "genre, target, tone は必須です" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "OpenAI API キーが設定されていません" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey });

    if (!genre || !target || !tone) {
      return NextResponse.json(
        { error: "genre, target, tone は必須です" },
        { status: 400 }
      );
    }

    const keywordInstruction = keyword
      ? `- 「${keyword}」というキーワードを含める`
      : "";

    const prompt = `以下の条件でX（旧Twitter）の投稿を1つ生成してください。

条件：
- ジャンル：${genre}
- ターゲット：${target}
- トーン：${tone}
${keywordInstruction}
- 140文字以内（ハッシュタグ除く）
- 改行を適切に入れて読みやすくする
- 共感→主張→締め の構成にする
- 初心者に刺さる内容にする
- エンゲージメント（いいね・リプ）を意識する
- ハッシュタグを2〜4個つける

出力形式：
本文（改行込み）

ハッシュタグ（スペース区切り）

※本文とハッシュタグの間は空行1つ。それ以外の説明文は一切不要。`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "あなたはX（旧Twitter）のバズる投稿を作成する専門家です。簡潔で刺さる文章を書きます。",
        },
        { role: "user", content: prompt },
      ],
      max_tokens: 300,
      temperature: 0.8,
    });

    const content = completion.choices[0]?.message?.content?.trim() ?? "";

    return NextResponse.json({ content });
  } catch (error) {
    console.error("Generate error:", error);
    return NextResponse.json(
      { error: "投稿の生成に失敗しました" },
      { status: 500 }
    );
  }
}

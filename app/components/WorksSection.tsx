"use client";

import { useState } from "react";

type Platform = "iOS" | "Web";

type Work = {
  title: string;
  platform: Platform;
  category: string;
  description: string;
  url?: string;
  tech: string[];
  linkLabel: string;
};

const works: Work[] = [
  {
    title: "AIチャットボット導入サービス",
    platform: "Web",
    category: "AIチャットボットSaaS",
    description:
      "医療機関・士業・EC・製造業など業種別にカスタマイズできるRAGベースのAIチャットボットSaaS。音声通話モードや有人エスカレーション、使用量に応じた管理画面まで備え、Stripeでのオンライン契約・課金導線までを一貫して構築した。",
    url: "https://chatbot.ykdigitalworks.com/",
    tech: ["Next.js", "Claude API", "Supabase", "Stripe"],
    linkLabel: "サイトを見る",
  },
  {
    title: "Kokyakumi",
    platform: "iOS",
    category: "個人客の顧客管理",
    description:
      "接客業の方が、お客様を一人ずつ覚えておくための顧客管理アプリ。呼び名・好み・触れてはいけないこと・接客の記録・売掛をまとめて持ち、SNSの紐付けや売上の集計まで行う。すべて端末内に保存し、外部へ送信しない。日本語・英語・韓国語・繁体字中国語の4言語対応。",
    url: "/kokyakumi",
    tech: ["SwiftUI", "SwiftData", "StoreKit 2", "AdMob"],
    linkLabel: "紹介ページを見る",
  },
  {
    title: "Scanmi",
    platform: "iOS",
    category: "書類スキャン・文字起こし",
    description:
      "書類や名刺をカメラで取り込み、端末内の文字認識でテキストにして保存するアプリ。PDF への書き出し、切り直しと比率の補正まで備える。通信を一切行わず、取り込んだ書類が端末の外に出ない。",
    tech: ["SwiftUI", "VisionKit", "Vision", "PDFKit"],
    linkLabel: "近日公開",
  },
  {
    title: "Fastmi",
    platform: "iOS",
    category: "ファスティングタイマー",
    description:
      "断食の経過と目標をタイマーで追い、水分・回復期の食事・体重・血圧まで一本で記録するアプリ。目標の時間が来ると自動で終わるので、超過に気づかないことがない。7言語対応。",
    tech: ["SwiftUI", "SwiftData", "StoreKit 2", "AdMob"],
    linkLabel: "近日公開",
  },
  {
    title: "Glowmi",
    platform: "iOS",
    category: "AIスキンケア記録",
    description:
      "朝晩のスキンケアを写真とメモで記録し、Claude AIが肌の状態を分析してアドバイスするアプリ。7日間・月間のグラフ表示、RevenueCatによるサブスクリプション課金、4言語対応。",
    url: "https://apps.apple.com/app/glowmi-ai%E8%82%8C%E8%A8%BA%E6%96%AD-%E5%B0%8F%E9%A1%94%E7%BF%92%E6%85%A3/id6763681880",
    tech: ["SwiftUI", "Claude API", "RevenueCat", "SwiftData"],
    linkLabel: "App Store",
  },
  {
    title: "Hairmi",
    platform: "iOS",
    category: "頭皮・ヘアケア記録",
    description:
      "産後の抜け毛や更年期のボリューム低下に悩む女性向けの頭皮・ヘアケア記録アプリ。朝晩の頭皮記録に対してClaude AIが睡眠・ストレスとの相関を分析し、Before/After写真比較やタイムラプス動画で変化を可視化する。",
    url: "https://apps.apple.com/app/hairmi-%E9%A0%AD%E7%9A%AE%E3%82%B1%E3%82%A2-%E6%8A%9C%E3%81%91%E6%AF%9B-%E8%82%B2%E6%AF%9B%E8%A8%98%E9%8C%B2/id6774821384",
    tech: ["SwiftUI", "SwiftData", "Claude API", "RevenueCat"],
    linkLabel: "App Store",
  },
  {
    title: "荷待ちキロッカー",
    platform: "iOS",
    category: "物流・荷待ち記録",
    description:
      "トラック運転手向けに、施設での荷待ち時間を位置情報で自動検知し、ほぼ操作なしで記録するアプリ。記録は荷主へ待機時間を示す根拠として使われるため、時刻を補正しても補正前の値と補正の事実が残る設計とし、走行中はUIをロックする。広告は記録画面に出さず、課金もStoreKit 2による買い切り一つのみ。記録機能は無料で無制限。",
    url: "https://apps.apple.com/app/%E8%8D%B7%E5%BE%85%E3%81%A1%E3%82%AD%E3%83%AD%E3%83%83%E3%82%AB%E3%83%BC/id6806569228",
    tech: ["SwiftUI", "SwiftData", "Core Location", "StoreKit 2"],
    linkLabel: "App Store",
  },
  {
    title: "めしろぐ",
    platform: "iOS",
    category: "食事ログ",
    description:
      "食事を写真に撮るだけで、AIがカロリーと食費を自動で記録。栄養バランスと家計をひとつのアプリで同時に管理できる。",
    url: "https://apps.apple.com/app/%E3%82%81%E3%81%97%E3%82%8D%E3%81%90/id6761912060",
    tech: ["SwiftUI", "Vision", "Core Data"],
    linkLabel: "App Store",
  },
  {
    title: "Gomidashi",
    platform: "iOS",
    category: "ゴミ出しリマインダー",
    description:
      "ゴミ収集日を曜日・週（毎週・第1〜4週）で登録し、今日出せるゴミをひと目で確認できる生活アプリ。",
    url: "https://apps.apple.com/jp/app/gomidashi/id6760887454",
    tech: ["SwiftUI", "SwiftData"],
    linkLabel: "App Store",
  },
  {
    title: "禁煙くん",
    platform: "iOS",
    category: "禁煙サポート",
    description:
      "銘柄(1箱の価格と本数)を登録し、1日の本数から週・月・年の節約額を算出するシンプルなアプリ。記録や通知の機能はあえて持たず、金額を示すところで止めている。",
    url: "https://apps.apple.com/jp/app/%E7%A6%81%E7%85%99%E3%81%8F%E3%82%93/id6760255111",
    tech: ["SwiftUI", "Google AdMob"],
    linkLabel: "App Store",
  },
  {
    title: "FaceNote",
    platform: "iOS",
    category: "商談・会議メモ",
    description:
      "名刺の画像とあわせて商談や会議のメモを管理。カレンダービューで過去の面談を振り返れる、ビジネスパーソン向けのメモアプリ。",
    url: "https://apps.apple.com/jp/app/facenote/id6760473491",
    tech: ["SwiftUI", "SwiftData", "PhotosUI"],
    linkLabel: "App Store",
  },
  {
    title: "影響力の法則",
    platform: "Web",
    category: "学習アプリ",
    description:
      "チャルディーニの6つの説得原則をインタラクティブに学べるWebアプリ。各原則の解説・演習・実践例を収録。",
    url: "https://cialdini-app.vercel.app/",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    linkLabel: "サイトを見る",
  },
  {
    title: "ポイント最適化ダッシュボード",
    platform: "Web",
    category: "家計ツール",
    description:
      "各種ポイントの残高・交換レート・有効期限を一元管理し、最も得な使い方をダッシュボードで提案する。",
    url: "https://point-optimizer-one.vercel.app/dashboard",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    linkLabel: "サイトを見る",
  },
];

const tabs = ["すべて", "iOS", "Web"] as const;
type Tab = (typeof tabs)[number];

function WorkRow({ work, index }: { work: Work; index: number }) {
  const hasLink = Boolean(work.url);
  const isInternal = work.url?.startsWith("/") && !work.url.startsWith("//");

  const content = (
    <>
      <span className="font-mono text-sm text-muted pt-1">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="max-w-2xl">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h3
            className={`font-serif text-xl sm:text-2xl transition-colors ${
              hasLink ? "group-hover:text-accent" : ""
            }`}
          >
            {work.title}
          </h3>
          <span className="font-mono text-xs text-muted tracking-wide">
            {work.platform} — {work.category}
          </span>
        </div>
        <p className="mt-3 text-[15px] leading-7 text-muted">
          {work.description}
        </p>
        <p className="mt-3 font-mono text-xs text-muted/80">
          {work.tech.join(" · ")}
        </p>
      </div>
      {hasLink ? (
        <>
          <span className="hidden sm:flex items-start pt-1 font-mono text-sm text-muted transition-all group-hover:text-accent group-hover:translate-x-1">
            {work.linkLabel} {isInternal ? "→" : "↗"}
          </span>
          <span className="sm:hidden font-mono text-xs text-accent">
            {work.linkLabel} {isInternal ? "→" : "↗"}
          </span>
        </>
      ) : (
        <span className="hidden sm:flex items-start pt-1 font-mono text-xs text-muted/70">
          {work.linkLabel}
        </span>
      )}
    </>
  );

  if (!hasLink) {
    return (
      <li className="border-t border-line">
        <div className="grid gap-y-3 py-9 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6">
          {content}
        </div>
      </li>
    );
  }

  return (
    <li className="border-t border-line">
      <a
        href={work.url}
        target={isInternal ? undefined : "_blank"}
        rel={isInternal ? undefined : "noopener noreferrer"}
        className="group grid gap-y-3 py-9 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6"
      >
        {content}
      </a>
    </li>
  );
}

export default function WorksSection() {
  const [active, setActive] = useState<Tab>("すべて");
  const filtered =
    active === "すべて" ? works : works.filter((w) => w.platform === active);

  return (
    <section id="works" className="pb-24 scroll-mt-20">
      <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <h2 className="font-serif text-2xl sm:text-3xl">制作実績</h2>
          <span className="font-mono text-xs uppercase tracking-widest text-muted">
            Works
          </span>
        </div>
        <div className="flex gap-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActive(tab)}
              aria-pressed={active === tab}
              className={`font-mono text-xs uppercase tracking-widest transition-colors ${
                active === tab
                  ? "text-accent"
                  : "text-muted hover:text-ink"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>
      <ul>
        {filtered.map((work, i) => (
          <WorkRow key={work.title} work={work} index={i} />
        ))}
      </ul>
    </section>
  );
}

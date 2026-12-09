import type { Metadata } from "next";
import Link from "next/link";
import { StoreLink } from "./store-link";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kokyakumi｜掛け持ちでも、顧客名簿はひとつ。",
  alternates: { canonical: "/kokyakumi" },
  openGraph: {
    title: "Kokyakumi｜掛け持ちでも、顧客名簿はひとつ。",
    description: "出会ったお店と来店記録を、お客様ごとに。20人まで無料。",
    url: "/kokyakumi", siteName: "YK Digital Works", type: "website", locale: "ja_JP",
  },
  twitter: { card: "summary", title: "Kokyakumi｜掛け持ちでも、顧客名簿はひとつ。", description: "出会ったお店と来店記録を、お客様ごとに。20人まで無料。" },
  description: "どのお店で出会ったか、最後にいつ会ったか。掛け持ちで接客する方のためのiPhone顧客管理アプリ。20人まで無料。",
};

const plans = [
  { name: "無料", price: "¥0", detail: "20人まで登録。来店記録・今月の売上や取り分の確認・CSV書き出し。広告あり。" },
  { name: "広告を消す", price: "¥300", term: " 買い切り", detail: "広告なし。60人まで登録。" },
  { name: "Kokyakumi Pro", price: "¥100", term: " / 月", detail: "広告なし。登録人数は無制限。月ごとの売上推移やお客様ごとの売上順位を確認。" },
];

export default function KokyakumiPage() {
  return (
    <main className={styles.page}>
      <div className={styles.wrap}>
        <header className={styles.header}>
          <Link href="/" className={styles.brand}>YK Digital Works</Link>
          <StoreLink placement="header" className={styles.headerLink}>App Store ↗</StoreLink>
        </header>

        <section className={styles.hero} aria-labelledby="kokyakumi-title">
          <div className={styles.intro}>
            <p className={styles.eyebrow}>KOKYAKUMI / iPHONE顧客管理</p>
            <h1 id="kokyakumi-title">掛け持ちでも、<br />顧客名簿はひとつ。</h1>
            <p className={styles.lead}>どのお店で出会ったか、最後にいつ会ったか。お店が違っても、お客様ごとにまとめて振り返れます。</p>
            <StoreLink placement="hero" className={styles.button}>iPhoneで無料ではじめる <span aria-hidden="true">↗</span></StoreLink>
            <p className={styles.small}>20人まで無料・iOS 17以降</p>
          </div>
          <figure className={styles.figure}>
            <div className={styles.demo}>
              <div className={styles.demoHead}><span>顧客一覧</span><span className={styles.demoTag}>架空の例</span></div>
              <div className={styles.person}><span className={styles.initial} aria-hidden="true">ミ</span><div><strong>ミナさん</strong><span>出会ったお店：A店</span></div></div>
              <div className={styles.person}><span className={styles.initial} aria-hidden="true">ユ</span><div><strong>ユウさん</strong><span>出会ったお店：B店</span></div></div>
              <div className={styles.history}>
                <p>ミナさんの来店記録</p>
                <ul><li><time dateTime="2026-12-04">12月4日</time><span>前回話した映画の感想</span></li><li><time dateTime="2026-11-21">11月21日</time><span>おすすめの映画を聞いた</span></li></ul>
              </div>
            </div>
            <figcaption>記録のイメージです。実際のアプリ画面とは異なります。</figcaption>
          </figure>
        </section>

        <section className={styles.section} aria-labelledby="use">
          <p className={styles.eyebrow}>01 / 使い方</p>
          <h2 id="use">次に会うとき、前回の話から。</h2>
          <ol className={styles.grid}>
            <li><span className={styles.index}>01</span><h3>出会ったお店を残す</h3><p>お客様に「出会ったお店」を紐付け。掛け持ちでも、どこで出会った方か見返せます。</p></li>
            <li><span className={styles.index}>02</span><h3>接客のあとに記録</h3><p>一覧でお客様を長押しして来店を記録。その日の会話や好みは必要な分だけ。</p></li>
            <li><span className={styles.index}>03</span><h3>自分の売上を振り返る</h3><p>今月の売上と取り分を確認。Proなら月ごとの推移やお客様別の売上順位も見られます。</p></li>
          </ol>
        </section>

        <section className={styles.section} aria-labelledby="price">
          <p className={styles.eyebrow}>02 / 料金</p>
          <h2 id="price">まずは20人まで、無料で。</h2>
          <ul className={styles.grid}>
            {plans.map(plan => <li key={plan.name}><h3>{plan.name}</h3><p className={styles.price}><strong>{plan.price}</strong><span>{plan.term}</span></p><p>{plan.detail}</p></li>)}
          </ul>
          <p className={styles.small}>登録済みのお客様の閲覧・編集・CSV書き出しは、無料のまま使えます。</p>
          <StoreLink placement="pricing" className={styles.button}>App Storeで見る <span aria-hidden="true">↗</span></StoreLink>
        </section>

        <footer className={styles.footer}><Link href="/">YK Digital Works</Link><Link href="/privacy">プライバシーポリシー</Link><Link href="/terms">利用規約</Link></footer>
      </div>
    </main>
  );
}

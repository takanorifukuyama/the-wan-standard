import Image from 'next/image'
import Nav from '@/components/Nav'

export default function AboutPage() {
  return (
    <>
      <Nav />

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          ABOUT HERO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
        <Image
          src="/assets/tws-vi/tws-vi-hero-mood.jpeg"
          alt="About hero mood"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-p3/70" />

        <div className="relative z-10 flex flex-col items-center text-center px-8 max-w-2xl">
          <p className="font-serif-en font-light tracking-[0.5em] text-s2/70 text-[11px] uppercase mb-12">
            About Our Brand
          </p>
          <div className="h-px w-16 bg-s2/40 mb-12" />
          <h1 className="font-serif-ja font-semibold text-[clamp(2rem,5vw,3.5rem)] text-p1 leading-[1.6] tracking-wide mb-6">
            THE WAN STANDARDとは
          </h1>
          <p className="font-sans-ja text-n1 text-sm leading-[2.4] tracking-wide max-w-lg">
            愛犬が、ちゃんと食べられる品質を、日本の基準にする。
            腕利きの作り手が生んだ一椀を選びぬき、万の愛犬のもとへ届ける。
          </p>
          <div className="h-px w-16 bg-s2/40 mt-12" />
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          WHY — なぜ存在するのか
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-32 md:py-44">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-20 text-center">
            Why We Exist
          </p>

          <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-24 text-center">
            愛犬のために選ぶものは、
            <br />
            本来もっと静かに決められていい。
          </h2>

          <div className="grid md:grid-cols-2 gap-16 md:gap-20 items-start">
            <div className="space-y-8 font-sans-ja text-p2/70 text-sm leading-[2.4] tracking-wide">
              <p>
                市場に出回る犬用食器の多くは、食品安全基準が曖昧なままです。どれを選べばいいか分からない飼い主が多い一方で、本当に良いものを作る職人の存在は知られることなく埋もれています。
              </p>
              <p>
                THE WAN STANDARD は、このギャップを埋めるために生まれました。食品衛生法に準拠した素材・加工のみを認証基準として採用し、審査を通過した作り手の品だけを届けます。
              </p>
            </div>
            <div className="space-y-8 font-sans-ja text-p2/70 text-sm leading-[2.4] tracking-wide">
              <p>
                愛犬が口にする器だから、人と同じ安全基準で選ぶべきだ。その信念が、すべての前提になっています。
              </p>
              <p>
                厚くて、ざらざらした椀。つるつるに仕上げられていないから、作り手の手が残る。割れたらその姿でまた使えるような、長く付き合える器。そういう「嘘のないもの」を基準にしたい。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          BRAND PROMISE — 3つの約束
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p3 py-32 md:py-44">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/40 text-[11px] uppercase mb-28 text-center">
            Brand Promise
          </p>

          <div className="grid md:grid-cols-3 gap-16 md:gap-0">
            {[
              {
                num: '01',
                title: '食品衛生法基準適合',
                text: '取り扱う商品すべてが「人が食べられる」品質を満たす。日本の食品衛生法に準拠した素材・加工のみを認証基準として採用しています。基準の明示が、選ぶ理由になります。',
              },
              {
                num: '02',
                title: '腕利きの作り手厳選',
                text: '自社製造・OEMはおこないません。バイヤー審査を通過した作り手のものだけを仕入れ、並べます。ブランドの役割はバイヤーであり、キュレーターです。',
              },
              {
                num: '03',
                title: '椀の美学',
                text: 'パッケージ・同梱物・ECのUIすべてに「器」の比喩を貫徹します。商品を届けるだけでなく、体験そのものが基準になるよう設計しています。',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex flex-col pt-10 ${i > 0 ? 'md:border-l md:border-s2/15 md:pl-12' : ''}`}
              >
                <div className="h-px bg-s2/20 mb-10" />
                <span className="font-serif-en text-s2 text-5xl font-light tracking-wider mb-8">
                  {item.num}
                </span>
                <h3 className="font-serif-ja text-p1 text-base tracking-[0.08em] font-medium mb-6">
                  {item.title}
                </h3>
                <p className="font-sans-ja text-n1 text-sm leading-[2.2] font-light">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          WAN の意味 — 五つの漢字
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-32 md:py-44">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <div className="text-center mb-28">
            <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-16">
              The Meaning of WAN
            </p>
            <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium">
              WAN に重ねた、五つの意味
            </h2>
          </div>

          {/* Three pillars */}
          <div className="grid md:grid-cols-3 gap-0 border-t border-s2/10 mb-0">
            {[
              {
                kanji: '椀',
                reading: 'わん',
                title: '器 — 厚く、ざらざらとした、嘘のない器',
                desc: 'つるつるでなく、手で触れると素地のざらつきが残る。割れたら欠片になる厚み。食品衛生法基準に適合した、見た目だけでなく手触りまで正直な器。',
                accent: true,
              },
              {
                kanji: '腕',
                reading: 'わん',
                title: '職人の腕 — 取り扱う作り手の技術',
                desc: '日本全国の審査通過工房のみ掲載。確かな技術と誇りが宿る作品だけを届けます。作り手紹介と品質訴求の核となる意味です。',
                accent: false,
              },
              {
                kanji: '万',
                reading: 'ばん',
                title: '万の犬へ — 普遍的な基準',
                desc: '犬種・サイズを問わず使えるラインナップ。すべての愛犬に、最高の器を。基準・認定訴求の根拠となる意味です。',
                accent: false,
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`px-8 md:px-10 py-14 border-b border-s2/10 ${i > 0 ? 'md:border-l' : ''} border-s2/10`}
              >
                <span className={`font-serif-ja text-7xl leading-none mb-4 block ${item.accent ? 'text-s1' : 'text-p2'}`}>
                  {item.kanji}
                </span>
                <p className="font-sans-ja text-n1/40 text-[10px] tracking-[0.2em] mb-6">
                  {item.reading}
                </p>
                <div className="w-8 h-px bg-s2/30 mb-6" />
                <h3 className="font-serif-ja text-p2 text-sm tracking-[0.08em] font-medium mb-4">
                  {item.title}
                </h3>
                <p className="font-sans-ja text-p2/60 text-xs leading-[2] font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Two supplementary */}
          <div className="grid md:grid-cols-2 gap-0 border-t border-b border-s2/10">
            {[
              {
                kanji: '和',
                reading: 'わ',
                title: '調和・日本の品質',
                desc: '日本産訴求とコミュニティ。日本の工芸文化が育んだ美意識を、愛犬との暮らしに取り込む。',
              },
              {
                kanji: '環',
                reading: 'わ',
                title: '作り手→飼い主→愛犬の循環',
                desc: 'サステナビリティとコミュニティ。作り手から飼い主、そして愛犬へ。良いものの循環をつくる。',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`px-8 md:px-10 py-14 ${i > 0 ? 'md:border-l' : ''} border-s2/10`}
              >
                <span className="font-serif-ja text-5xl text-p2/40 leading-none mb-4 block">
                  {item.kanji}
                </span>
                <p className="font-sans-ja text-n1/30 text-[10px] tracking-[0.2em] mb-6">
                  {item.reading}
                </p>
                <div className="w-6 h-px bg-s2/20 mb-6" />
                <h3 className="font-serif-ja text-p2/60 text-sm tracking-[0.08em] font-medium mb-4">
                  {item.title}
                </h3>
                <p className="font-sans-ja text-p2/40 text-xs leading-[2] font-light">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CURATION — 審査の哲学
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative py-32 md:py-44 overflow-hidden">
        <Image
          src="/assets/tws-creative/tws-mood-ceramic-texture.jpeg"
          alt="ceramic texture"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-p1/88" />

        <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-8">
            Curation Philosophy
          </p>
          <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-6">
            審査の哲学
          </h2>
          <p className="font-sans-ja text-p2/50 text-sm leading-[2.2] tracking-wide mb-24 max-w-lg">
            何でも揃える場ではありません。迷わず選べる状態をつくるために、前提から整えます。
          </p>

          <div className="grid md:grid-cols-3 gap-16 md:gap-0">
            {[
              {
                step: '01',
                label: '申請',
                desc: '全国の工房・職人が、TWS認定基準への適合を申請。食品衛生法準拠の証明書類一式を提出します。',
              },
              {
                step: '02',
                label: '審査',
                desc: '専門家チームが素材・製法・仕上げを多角的に審査。現地訪問も含む厳格なプロセスを経ます。',
              },
              {
                step: '03',
                label: '認証',
                desc: '審査通過工房のみ「TWS認定」を取得。認証後も定期的な再審査を実施し、基準を維持します。',
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex flex-col pt-10 ${i > 0 ? 'md:border-l md:border-p2/10 md:pl-12' : ''}`}
              >
                <div className="h-px bg-p2/15 mb-10" />
                <span className="font-serif-en text-s2 text-4xl font-light mb-3">{item.step}</span>
                <h3 className="font-serif-ja text-p2 text-lg mb-6 tracking-wide">{item.label}</h3>
                <p className="font-sans-ja text-sm text-p2/60 leading-[2.2] font-light">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          TARGET — 誰のために
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p2 py-32 md:py-44">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/40 text-[11px] uppercase mb-28 text-center">
            For Whom
          </p>

          <h2 className="font-serif-ja text-p1 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-20 text-center">
            愛犬を「家族」として暮らす、
            <br />
            すべての人のために。
          </h2>

          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-8">
              <h3 className="font-serif-ja text-p1 text-base tracking-wide font-medium">
                機能的なベネフィット
              </h3>
              <div className="space-y-4">
                {[
                  '基準が明示されているから、迷わず選べる',
                  '審査済みの作り手だけが並ぶから、安心できる',
                  '情報が整理されているから、比較しやすい',
                  '贈答にも使える、上質なパッケージ',
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 bg-s2/40 rounded-full mt-2.5 shrink-0" />
                    <p className="font-sans-ja text-n1 text-sm leading-[2] font-light">{text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-8">
              <h3 className="font-serif-ja text-p1 text-base tracking-wide font-medium">
                情緒的なベネフィット
              </h3>
              <div className="space-y-4">
                {[
                  '「家族への一椀」を選んでいる自分への誇り',
                  '愛犬の日常が上質になる実感',
                  '「ちゃんとした飼い主でありたい」という自己像の補強',
                  '選ぶ行為そのものが、愛犬への敬意になる',
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-1.5 h-1.5 bg-s2/40 rounded-full mt-2.5 shrink-0" />
                    <p className="font-sans-ja text-n1 text-sm leading-[2] font-light">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SCENES — 実際の暮らし
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-20 md:py-28">
        <div className="px-8 md:px-16 mb-12">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-4">
            Scenes
          </p>
          <div className="h-px w-16 bg-s2/30" />
        </div>
        <div
          className="flex gap-5 overflow-x-auto pl-8 md:pl-16 pr-8 pb-8 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {[
            { src: '/assets/tws-creative/tws-scene-morning-walk-1.jpeg', caption: '朝の散歩、一緒に。' },
            { src: '/assets/tws-creative/tws-scene-cafe-terrace-3.jpeg', caption: 'カフェテラスのひととき。' },
            { src: '/assets/tws-creative/tws-scene-family-dog-3.jpeg', caption: '家族の時間、大切な器で。' },
            { src: '/assets/tws-creative/tws-scene-gw-spring-3.jpeg', caption: 'GWの空気に、新しい基準を。' },
            { src: '/assets/tws-creative/tws-scene-store-pickup-3.jpeg', caption: '店頭で受け取る、次のひと椀。' },
          ].map((item, i) => (
            <div
              key={i}
              className="flex-none snap-start group"
              style={{ width: 'clamp(280px, 38vw, 480px)' }}
            >
              <div className="relative overflow-hidden" style={{ height: '60vh', minHeight: '360px' }}>
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <p className="font-serif-ja text-p2/50 text-sm mt-5 tracking-wide">
                {item.caption}
              </p>
            </div>
          ))}
          <div className="flex-none w-8 md:w-16" />
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          CRAFTSPEOPLE — 作り手
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-32 md:py-40">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-8">
                Craftspeople
              </p>
              <div className="h-px w-16 bg-s2/30 mb-10" />
              <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[1.8] font-medium mb-8">
                腕利きの作り手たちと、
                <br />
                一椀を共につくる。
              </h2>
              <p className="font-sans-ja text-p2/60 text-sm leading-[2.4] tracking-wide mb-10">
                日本各地に眠る、確かな技と誇りを持つ工房。THE WAN STANDARD は、そうした作り手と愛犬家をつなぐ役割を担います。作り手の顔と技が見えるから、選ぶことが信頼につながる。
              </p>
              <p className="font-sans-ja text-p2/40 text-sm leading-[2.4] tracking-wide mb-12">
                現在、作り手の紹介ページを準備しています。審査を通過した工房のストーリーと技を、もうしばらくお待ちください。
              </p>
              <div className="inline-block border border-s2/20 px-8 py-3">
                <span className="font-serif-en text-s2/40 text-xs tracking-[0.3em] uppercase">
                  Coming Soon
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="relative overflow-hidden" style={{ aspectRatio: '4/5' }}>
                <Image
                  src="/assets/tws-creative/tws-mood-seal-stamp.jpeg"
                  alt="seal stamp"
                  fill
                  className="object-cover"
                />
              </div>
              <div
                className="absolute border border-s2/20 pointer-events-none"
                style={{ inset: '-12px 12px 12px -12px', zIndex: -1 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          wan selection について
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p3 py-32 md:py-44">
        <div className="max-w-3xl mx-auto px-8 md:px-16 text-center">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/40 text-[11px] uppercase mb-6">
            wan selection
          </p>
          <p className="font-serif-en font-light tracking-[0.2em] text-s2/20 text-[10px] mb-20">
            by THE WAN STANDARD
          </p>

          <h2 className="font-serif-ja text-p1 text-[clamp(1.25rem,3vw,1.75rem)] tracking-[0.1em] leading-[2] font-medium mb-16">
            バーナードスクエアで会える、
            <br />
            コラボラインについて
          </h2>

          <div className="space-y-6 text-left font-sans-ja text-n1 text-sm leading-[2.4] tracking-wide max-w-xl mx-auto">
            <p>
              wan selection は、THE WAN STANDARD の一部商品を、バーナードスクエア（バナスク）の時間と空間に合わせて編集したコラボラインです。
            </p>
            <p>
              来店の体験をその場で終わらせず、その後の暮らしまでつなげる店頭導線として展開します。バナスクで wan selection に出会い、THE WAN STANDARD のECで暮らしに取り入れる。その循環をつくります。
            </p>
          </div>

          <div className="mt-16 pt-16 border-t border-s2/10">
            <p className="font-sans-ja text-n1/30 text-[10px] tracking-wide max-w-md mx-auto">
              wan selection はバナスク限定のコラボラインです。単独ブランドではなく、THE WAN STANDARD の店頭編集ラインとして運用します。
            </p>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          FOOTER
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <footer className="bg-p3">
        <div className="h-px bg-gradient-to-r from-transparent via-s2/30 to-transparent" />
        <div className="max-w-7xl mx-auto px-8 md:px-16 py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <span className="font-serif-en font-light tracking-[0.3em] text-s2/60 text-xs uppercase">
            THE WAN STANDARD
          </span>
          <div className="flex gap-10">
            <a href="#" className="font-sans-ja text-n1/40 text-[11px] tracking-wide hover:text-s2/60 transition-colors">
              特定商取引法に基づく表記
            </a>
            <a href="#" className="font-sans-ja text-n1/40 text-[11px] tracking-wide hover:text-s2/60 transition-colors">
              お問い合わせ
            </a>
          </div>
        </div>
        <div className="pb-6 text-center">
          <p className="font-sans-ja text-n1/20 text-[10px] tracking-wide">
            &copy; 2026 THE WAN STANDARD. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  )
}

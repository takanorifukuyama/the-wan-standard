import Image from 'next/image'
import Nav from '@/components/Nav'

export default function Home() {
  return (
    <>
      <Nav />

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          1. HERO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative h-screen min-h-[700px] overflow-hidden">
        <Image
          src="/assets/tws-hero/tws-hero-grok-1-overhead-ceramic-bowl.jpeg"
          alt="overhead ceramic bowl"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-p3 via-p3/50 to-transparent" />

        {/* Text — left-bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-20 pb-24 md:pb-32">
          <div className="max-w-3xl">
            <p className="font-serif-en font-light tracking-[0.5em] text-s2/80 text-[11px] mb-10 uppercase">
              THE WAN STANDARD
            </p>

            <h1 className="font-serif-ja font-semibold text-[clamp(2rem,5.5vw,3.75rem)] leading-[1.5] text-p1 mb-8 tracking-wide">
              愛犬の椀に、
              <br />
              妥協はいらない。
            </h1>

            <p className="font-sans-ja text-n1 text-sm leading-[2.2] mb-12 max-w-md tracking-wide">
              食品衛生法基準に適合したものだけを選び、
              <br />
              腕の確かな作り手の品だけを届ける。
              <br />
              愛犬との毎日に、静かな基準を置くセレクトショップ。
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#membership"
                className="inline-flex items-center justify-center bg-p1 text-p3 px-12 py-4 text-xs tracking-[0.2em] font-sans-ja hover:bg-s2 transition-colors duration-500 min-w-[260px]"
              >
                会員登録して先行案内を受け取る
              </a>
              <a
                href="#collection"
                className="inline-flex items-center justify-center border border-p1/20 text-p1/70 px-12 py-4 text-xs tracking-[0.2em] font-sans-ja hover:border-s2/50 hover:text-s2 transition-all duration-500 min-w-[260px]"
              >
                商品を見る
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-s2/40 to-transparent" />
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          2. PHILOSOPHY — 椀・腕・万
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-32 md:py-44">
        <div className="mx-auto max-w-5xl px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-20 text-center">
            Philosophy
          </p>

          <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-28 text-center">
            選ぶ前提を、整える。
          </h2>

          {/* 3 pillars — horizontal on desktop */}
          <div className="grid md:grid-cols-3 gap-16 md:gap-12">
            {/* 椀 */}
            <div className="flex flex-col">
              <span className="font-serif-ja text-8xl text-s1 leading-none mb-6">椀</span>
              <div className="w-10 h-px bg-s2/40 mb-8" />
              <h3 className="font-serif-ja text-p2 text-base tracking-[0.1em] mb-4 font-medium">
                素地のまま、厚く。
              </h3>
              <p className="font-sans-ja text-sm text-p2/70 leading-[2] font-light">
                つるつるでなく、ざらざらとした手触り。割れても欠片になる、そこに覚悟がある厚み。食品衛生法基準に適合した、嘘のない器。
              </p>
            </div>

            {/* 腕 */}
            <div className="flex flex-col md:border-l md:border-s2/15 md:pl-12">
              <span className="font-serif-ja text-8xl text-p2 leading-none mb-6">腕</span>
              <div className="w-10 h-px bg-s2/40 mb-8" />
              <h3 className="font-serif-ja text-p2 text-base tracking-[0.1em] mb-4 font-medium">
                腕利きの作り手
              </h3>
              <p className="font-sans-ja text-sm text-p2/70 leading-[2] font-light">
                腕の確かな作り手の品だけを、責任を持って選ぶ。審査を通過した作り手だけが、ここに並ぶ。
              </p>
            </div>

            {/* 万 */}
            <div className="flex flex-col md:border-l md:border-s2/15 md:pl-12">
              <span className="font-serif-ja text-8xl text-p2 leading-none mb-6">万</span>
              <div className="w-10 h-px bg-s2/40 mb-8" />
              <h3 className="font-serif-ja text-p2 text-base tracking-[0.1em] mb-4 font-medium">
                万の愛犬へ
              </h3>
              <p className="font-sans-ja text-sm text-p2/70 leading-[2] font-light">
                愛犬との暮らしに、無理なく置けるものだけを届ける。万の愛犬に、ひとつの基準を。
              </p>
            </div>
          </div>

          <p className="font-sans-ja text-n1/60 text-sm leading-[2.2] text-center mt-28 max-w-lg mx-auto tracking-wide">
            何でも揃える場ではありません。
            迷わず選べる状態をつくるために、前提から整えるセレクトショップです。
          </p>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          3. BRAND STORY
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="relative bg-p3 py-32 md:py-44 overflow-hidden">
        <Image
          src="/assets/tws-creative/tws-mood-ceramic-texture.jpeg"
          alt="ceramic texture"
          fill
          className="object-cover opacity-[0.06]"
        />

        <div className="relative max-w-2xl mx-auto px-8 md:px-16 text-center">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/40 text-[11px] uppercase mb-20">
            Story
          </p>

          <h2 className="font-serif-ja text-p1 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-24">
            ひとつの椀に、
            <br />
            基準を込める。
          </h2>

          <div className="space-y-8 text-left">
            <p className="font-sans-ja text-n1 text-sm leading-[2.6] tracking-[0.05em]">
              愛犬のために選ぶものは、本来もっと静かに決められていい。派手な言葉やその時々の流行ではなく、「これなら置ける」と思える確かな基準で。
            </p>
            <p className="font-sans-ja text-n1 text-sm leading-[2.6] tracking-[0.05em]">
              厚く、ざらざらとした椀。つるつるに磨かれていないからこそ、作り手の手が残る。割れたら割れた姿でまた使えるような、そういう器を基準にしたい。
            </p>
            <p className="font-sans-ja text-n1 text-sm leading-[2.6] tracking-[0.05em]">
              THE WAN STANDARD は、その考えから生まれました。商品を増やすことより先に、選び方の前提を整える。その積み重ねが、愛犬との暮らしを少しずつ整えていきます。
            </p>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          4. SCENES — 横スクロール
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-20 md:py-28">
        <div className="px-8 md:px-16 mb-12 flex items-center justify-between">
          <div>
            <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-4">
              Scenes
            </p>
            <div className="h-px w-16 bg-s2/40" />
          </div>
          <p className="font-sans-ja text-n1/40 text-[10px] tracking-[0.15em]">SCROLL →</p>
        </div>

        <div
          className="flex gap-5 overflow-x-auto pl-8 md:pl-16 pr-8 pb-8 snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {[
            { src: '/assets/tws-creative/tws-scene-morning-walk-2.jpeg', caption: '朝の散歩、一緒に。' },
            { src: '/assets/tws-creative/tws-scene-cafe-terrace-1.jpeg', caption: 'カフェテラスのひととき。' },
            { src: '/assets/tws-creative/tws-scene-family-dog-2.jpeg', caption: '家族の時間、大切な器で。' },
            { src: '/assets/tws-creative/tws-scene-gw-spring-1.jpeg', caption: 'GWの空気に、新しい基準を。' },
            { src: '/assets/tws-creative/tws-scene-store-pickup-1.jpeg', caption: '店頭で受け取る、次のひと椀。' },
          ].map((item, i) => (
            <div
              key={i}
              className="flex-none snap-start group"
              style={{ width: 'clamp(300px, 42vw, 540px)' }}
            >
              <div
                className="relative overflow-hidden"
                style={{ height: '65vh', minHeight: '380px' }}
              >
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
                />
              </div>
              <p className="font-serif-ja text-p2/60 text-sm mt-5 tracking-wide">
                {item.caption}
              </p>
            </div>
          ))}
          <div className="flex-none w-8 md:w-16" />
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          5. PRODUCT CATEGORIES
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="collection" className="bg-p1 pt-4 pb-32 md:pb-44">
        <div className="max-w-6xl mx-auto px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-8 text-center">
            Collection
          </p>
          <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-4 text-center">
            愛犬との暮らしに合わせて選ぶ
          </h2>
          <p className="font-sans-ja text-n1/50 text-xs tracking-[0.1em] text-center mb-24">
            何を売るかより先に、なぜ選ぶかを明確にする。
          </p>

          <div className="space-y-0">
            {/* Food */}
            <div className="group grid md:grid-cols-2 gap-0 border-t border-s2/10">
              <div className="relative overflow-hidden bg-p3/[0.03] aspect-[16/10] md:aspect-auto">
                <Image
                  src="/assets/tws-creative/tws-mood-ceramic-texture.jpeg"
                  alt="ドッグフード"
                  fill
                  className="object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif-ja text-s2/15 text-[120px] md:text-[160px] leading-none select-none">椀</span>
                </div>
              </div>
              <div className="flex flex-col justify-center p-12 md:p-16 lg:p-20 group-hover:bg-p1/80 transition-colors duration-500">
                <p className="font-serif-en text-s2/40 text-[10px] tracking-[0.3em] uppercase mb-6">Food</p>
                <h3 className="font-serif-ja text-p3 text-xl tracking-[0.1em] font-medium mb-6">
                  ドッグフード
                </h3>
                <p className="font-sans-ja text-p2/60 text-sm leading-[2.2] tracking-wide mb-8">
                  毎日の食卓の基準になる主食。品質、背景、続けやすさまで見て選んだラインアップです。
                </p>
                <div className="w-8 h-px bg-s2/20 group-hover:w-16 group-hover:bg-s2/50 transition-all duration-700" />
              </div>
            </div>

            {/* Treats */}
            <div className="group grid md:grid-cols-2 gap-0 border-t border-s2/10">
              <div className="flex flex-col justify-center p-12 md:p-16 lg:p-20 md:order-1 group-hover:bg-p1/80 transition-colors duration-500">
                <p className="font-serif-en text-s2/40 text-[10px] tracking-[0.3em] uppercase mb-6">Treats</p>
                <h3 className="font-serif-ja text-p3 text-xl tracking-[0.1em] font-medium mb-6">
                  おやつ
                </h3>
                <p className="font-sans-ja text-p2/60 text-sm leading-[2.2] tracking-wide mb-8">
                  ごほうびにも、外出にも。量よりも、渡す理由がきちんとあるものを揃えます。
                </p>
                <div className="w-8 h-px bg-s2/20 group-hover:w-16 group-hover:bg-s2/50 transition-all duration-700" />
              </div>
              <div className="relative overflow-hidden bg-p3/[0.03] aspect-[16/10] md:aspect-auto md:order-2">
                <Image
                  src="/assets/tws-creative/tws-scene-cafe-terrace-2.jpeg"
                  alt="おやつ"
                  fill
                  className="object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif-ja text-s2/15 text-[120px] md:text-[160px] leading-none select-none">腕</span>
                </div>
              </div>
            </div>

            {/* Lifestyle */}
            <div className="group grid md:grid-cols-2 gap-0 border-t border-b border-s2/10">
              <div className="relative overflow-hidden bg-p3/[0.03] aspect-[16/10] md:aspect-auto">
                <Image
                  src="/assets/tws-creative/tws-scene-family-dog-1.jpeg"
                  alt="ライフスタイル用品"
                  fill
                  className="object-cover opacity-80 group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-serif-ja text-s1/10 text-[120px] md:text-[160px] leading-none select-none">万</span>
                </div>
              </div>
              <div className="flex flex-col justify-center p-12 md:p-16 lg:p-20 group-hover:bg-p1/80 transition-colors duration-500">
                <p className="font-serif-en text-s2/40 text-[10px] tracking-[0.3em] uppercase mb-6">Lifestyle</p>
                <h3 className="font-serif-ja text-p3 text-xl tracking-[0.1em] font-medium mb-6">
                  ライフスタイル用品
                </h3>
                <p className="font-sans-ja text-p2/60 text-sm leading-[2.2] tracking-wide mb-8">
                  器、道具、日々の所作を整えるもの。愛犬との暮らしに、静かな美しさを添えるための品です。
                </p>
                <div className="w-8 h-px bg-s2/20 group-hover:w-16 group-hover:bg-s2/50 transition-all duration-700" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          6. BRAND PROMISE
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p3 py-32 md:py-44">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <p className="font-serif-en font-light tracking-[0.4em] text-s2/40 text-[11px] uppercase mb-28 text-center">
            Promise
          </p>

          <div className="grid md:grid-cols-3 gap-16 md:gap-0">
            {[
              { num: '01', title: '食品衛生法基準適合', text: '取り扱う商品すべてが「人が食べられる」品質を満たす。基準の明示が、選ぶ理由になる。' },
              { num: '02', title: '腕利きの作り手厳選', text: 'バイヤー審査を通過した作り手のものだけを仕入れ、並べる。セレクトの眼が、迷いを消す。' },
              { num: '03', title: '椀の美学', text: 'パッケージ・同梱物・ECのUIすべてに「器」の比喩を貫徹。体験そのものが基準になる。' },
            ].map((item, i) => (
              <div
                key={i}
                className={`flex flex-col pt-10 ${i > 0 ? 'md:border-l md:border-s2/15 md:pl-12' : ''}`}
              >
                <div className="h-px bg-s2/30 mb-10" />
                <span className="font-serif-en text-s2 text-5xl font-light tracking-wider mb-8">
                  {item.num}
                </span>
                <h3 className="font-serif-ja text-p1 text-base tracking-[0.08em] font-medium mb-4">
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
          7. wan selection
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p2 py-32 md:py-44 overflow-hidden">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="font-serif-en font-light tracking-[0.4em] text-s2 text-[11px] uppercase mb-4">
                wan selection
              </p>
              <p className="font-serif-en font-light tracking-[0.2em] text-s2/40 text-[10px] mb-16">
                by THE WAN STANDARD
              </p>

              <h2 className="font-serif-ja text-p1 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[1.8] font-medium mb-6">
                GW、バーナードスクエアで
                <br />
                会える一椀。
              </h2>

              <p className="font-serif-ja text-s2/60 text-xs tracking-[0.15em] mb-12">
                店頭で出会い、その先をECで続ける。
              </p>

              <div className="space-y-6 font-sans-ja text-n1/70 text-sm leading-[2.4] tracking-wide mb-14">
                <p>
                  GW期間、バーナードスクエアでは wan selection by THE WAN STANDARD のコーナーをご案内します。
                </p>
                <p>
                  wan selection は、THE WAN STANDARD の一部商品を、バナスクの時間と空間に合わせて編集したコラボラインです。来店の体験をその場で終わらせず、その後の暮らしまでつなげる店頭導線として展開します。
                </p>
              </div>

              <a
                href="#"
                className="inline-flex items-center justify-center border border-s2/30 text-s2 px-12 py-4 text-xs tracking-[0.15em] font-sans-ja hover:bg-s2 hover:text-p3 transition-all duration-500 min-w-[260px]"
              >
                wan selection GW特集を見る
              </a>
            </div>

            {/* Image grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/assets/tws-creative/tws-scene-gw-spring-2.jpeg"
                  alt="wan selection"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[3/4] overflow-hidden mt-12">
                <Image
                  src="/assets/tws-creative/tws-scene-store-pickup-2.jpeg"
                  alt="store pickup"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          <p className="font-sans-ja text-n1/30 text-[10px] mt-16 text-center tracking-wide">
            wan selection はバナスク限定のコラボラインです。単独ブランドではなく、THE WAN STANDARD の店頭編集ラインとして運用します。
          </p>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          8. BOPIS / STORE PICKUP
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-32 md:py-44">
        <div className="max-w-5xl mx-auto px-8 md:px-16">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/assets/tws-creative/tws-scene-store-pickup-3.jpeg"
                alt="store pickup"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <p className="font-serif-en font-light tracking-[0.4em] text-s2/60 text-[11px] uppercase mb-20">
                Store Pickup
              </p>

              <h2 className="font-serif-ja text-p3 text-[clamp(1.5rem,3.5vw,2.25rem)] tracking-[0.1em] leading-[2] font-medium mb-16">
                来店に合わせて、
                <br />
                受け取る。
              </h2>

              <div className="space-y-6 font-sans-ja text-p2/70 text-sm leading-[2.4] tracking-wide mb-14">
                <p>
                  店頭受取の価値は、便利さだけではありません。何を受け取るかを先に決めておくことで、当日の時間をそのぶん愛犬に使えます。
                </p>
                <p>
                  GW期間は、バーナードスクエア店頭受取の導線もご案内します。
                </p>
              </div>

              <a
                href="#"
                className="inline-flex items-center justify-center bg-p3 text-p1 px-12 py-4 text-xs tracking-[0.15em] font-sans-ja hover:bg-p2 transition-colors duration-500 min-w-[260px]"
              >
                店頭受取対象を見る
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          9. MEMBERSHIP CTA
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section id="membership" className="relative py-40 md:py-52 overflow-hidden">
        <Image
          src="/assets/tws-hero/tws-hero-grok-2-shiba-goldenhour.jpeg"
          alt="shiba golden hour"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-p3/60" />

        <div className="relative z-10 flex flex-col items-center text-center px-8">
          <div className="h-px w-20 bg-s2/50 mb-14" />

          <p className="font-serif-en font-light tracking-[0.4em] text-s1/50 text-[11px] uppercase mb-16">
            Membership
          </p>

          <h2 className="font-serif-ja text-p1 text-[clamp(1.5rem,4vw,2.5rem)] tracking-[0.1em] leading-[1.8] font-medium mb-10">
            次の一椀を、先に受け取る
          </h2>

          <p className="font-sans-ja text-n1 text-sm leading-[2.4] tracking-wide max-w-lg mb-20">
            EC公開情報、GW特集、季節のセレクション、wan selection の店頭企画などを、必要な時だけ静かにお届けします。
          </p>

          <a
            href="#"
            className="inline-flex items-center justify-center bg-s1 text-p1 px-14 py-4 text-xs tracking-[0.2em] font-sans-ja hover:bg-s1/80 transition-colors duration-500 min-w-[300px]"
          >
            会員登録して先行案内を受け取る
          </a>
          <p className="font-sans-ja text-n1/30 text-[10px] mt-8 tracking-wide">
            登録は1分ほどで完了します。
          </p>

          <div className="h-px w-20 bg-s2/50 mt-14" />
        </div>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          10. CLOSING
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section className="bg-p1 py-32 md:py-40">
        <div className="max-w-3xl mx-auto px-8 md:px-16 text-center">
          <div className="w-px h-20 bg-s2/20 mx-auto mb-16" />

          <p className="font-serif-en font-light tracking-[0.4em] text-s2/30 text-[11px] uppercase mb-16">
            THE WAN STANDARD
          </p>

          <h2 className="font-serif-ja text-p3 text-xl md:text-2xl tracking-[0.1em] leading-[2] font-medium mb-12">
            売るためではなく、
            <br />
            続けるために選ぶ。
          </h2>

          <p className="font-sans-ja text-n1/60 text-sm leading-[2.4] tracking-wide max-w-md mx-auto mb-16">
            短い流行や強い販促よりも、愛犬との暮らしの中で長く信頼されることを優先します。原材料、作り手、受け取り方、暮らしへの馴染み方。それぞれを丁寧に整えたうえで、商品を届けます。
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href="#membership"
              className="px-10 py-3 text-[11px] tracking-[0.15em] text-s1 border border-s1/20 hover:border-s1/60 hover:bg-s1/[0.03] transition-all duration-500 font-sans-ja"
            >
              会員登録
            </a>
            <a
              href="#collection"
              className="px-10 py-3 text-[11px] tracking-[0.15em] text-p2 border border-p2/10 hover:border-p2/30 transition-all duration-500 font-sans-ja"
            >
              商品一覧
            </a>
            <a
              href="#"
              className="px-10 py-3 text-[11px] tracking-[0.15em] text-s2 border border-s2/20 hover:border-s2/50 transition-all duration-500 font-sans-ja"
            >
              wan selection GW特集
            </a>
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

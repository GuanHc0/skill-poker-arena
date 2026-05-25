import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skill Poker Arena",
  description:
    "An immersive Texas Hold'em skill-card control system for live poker tables.",
  openGraph: {
    title: "Skill Poker Arena",
    description:
      "Texas Hold'em x Skill System x Immersive Interactive Experience",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <style
          dangerouslySetInnerHTML={{
            __html: `
              html,body{margin:0;min-height:100%;background:#050406!important;color:#f8eed3!important;font-family:Inter,"Microsoft YaHei",Arial,sans-serif;color-scheme:dark;overflow-x:hidden}
              body:before{content:"";position:fixed;inset:0;z-index:-3;background:radial-gradient(circle at 50% -10%,rgba(214,173,85,.32),transparent 34rem),radial-gradient(circle at 12% 18%,rgba(143,29,37,.38),transparent 32rem),radial-gradient(circle at 85% 18%,rgba(45,226,230,.16),transparent 30rem),#050406}
              body:after{content:"";position:fixed;inset:0;z-index:-2;pointer-events:none;background-image:radial-gradient(circle,rgba(247,229,181,.28) 0 1px,transparent 1.8px),radial-gradient(circle,rgba(45,226,230,.18) 0 1px,transparent 1.8px);background-size:86px 86px,118px 118px;opacity:.24;animation:criticalParticles 24s linear infinite}
              .critical-root{position:relative;min-height:100vh;background:transparent!important;color:#f8eed3!important}
              .critical-backdrop{position:fixed;inset:0;z-index:0;pointer-events:none;background:linear-gradient(115deg,transparent 0 44%,rgba(214,173,85,.14) 48%,transparent 52% 100%),repeating-linear-gradient(90deg,rgba(255,255,255,.035) 0 1px,transparent 1px 118px);mix-blend-mode:screen;animation:criticalSweep 11s ease-in-out infinite alternate}
              .version-watermark{position:fixed;right:18px;bottom:18px;z-index:60;border:1px solid rgba(214,173,85,.38);background:rgba(5,4,6,.72);backdrop-filter:blur(12px);padding:10px 14px;color:#d6ad55;font-size:11px;font-weight:800;letter-spacing:.22em;text-transform:uppercase;box-shadow:0 0 40px rgba(214,173,85,.16)}
              .gold-text{background:linear-gradient(90deg,#fff7d6,#d6ad55 42%,#7e541f);-webkit-background-clip:text;background-clip:text;color:transparent}
              .glass-panel,.metal,.hero-stage{border:1px solid rgba(247,229,181,.18)!important;background:rgba(12,10,14,.72)!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 24px 90px rgba(0,0,0,.44)!important;backdrop-filter:blur(18px)}
              .metal{background:linear-gradient(135deg,rgba(255,255,255,.15),transparent 25%),linear-gradient(180deg,rgba(247,229,181,.18),rgba(214,173,85,.08)),rgba(14,11,13,.86)!important}
              .hero-stage{position:relative;min-height:35rem;overflow:hidden;background:radial-gradient(ellipse at 50% 52%,rgba(214,173,85,.22),transparent 37%),radial-gradient(ellipse at 50% 52%,rgba(143,29,37,.34),transparent 53%),rgba(8,6,9,.82)!important}
              .poker-table{position:absolute;left:50%;top:52%;width:min(74vw,36rem);aspect-ratio:1.72;transform:translate(-50%,-50%) rotateX(58deg) rotateZ(-8deg);border:1px solid rgba(247,229,181,.42);border-radius:999px;background:radial-gradient(ellipse at center,rgba(32,13,18,.9),rgba(8,6,9,.96) 68%);box-shadow:inset 0 0 26px rgba(214,173,85,.24),inset 0 0 90px rgba(0,0,0,.8),0 0 90px rgba(214,173,85,.2)}
              .floating-card{position:absolute;width:5.2rem;height:7.2rem;border:1px solid rgba(247,229,181,.34);border-radius:.45rem;background:linear-gradient(160deg,rgba(255,255,255,.16),transparent 40%),linear-gradient(180deg,rgba(22,18,24,.94),rgba(7,5,8,.98));display:grid;place-items:center;color:#d6ad55;font-family:"Times New Roman",serif;font-size:2.4rem;box-shadow:0 20px 60px rgba(0,0,0,.45),0 0 28px rgba(214,173,85,.14);animation:criticalFloat 5.5s ease-in-out infinite}
              .floating-card.left{left:12%;top:18%;transform:rotate(-14deg)}.floating-card.right{right:12%;top:25%;color:#c83a42;animation-delay:.9s;transform:rotate(12deg)}.floating-card.bottom{left:50%;bottom:12%;color:#2de2e6;animation-delay:1.6s;transform:translateX(-50%) rotate(4deg)}
              button{cursor:pointer}
              @keyframes criticalParticles{to{background-position:180px 260px,-130px 210px}}
              @keyframes criticalSweep{from{transform:translateX(-2%) skewX(-2deg)}to{transform:translateX(2%) skewX(2deg)}}
              @keyframes criticalFloat{0%,100%{translate:0 0}50%{translate:0 -1rem}}
            `
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import {
  ChevronDown,
  CircleDot,
  Diamond,
  LibraryBig,
  Play,
  RadioTower,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";

type Suit = "spade" | "heart" | "diamond" | "club" | "joker";
type Rarity = "普通" | "稀有" | "传说";

type SkillCard = {
  id: string;
  suit: Suit;
  mark: string;
  name: string;
  effect: string;
  timing: string;
  limit: string;
  rarity: Rarity;
  tactic: string;
};

const deck: SkillCard[] = [
  ["♠A", "spade", "命运裁决", "指定一名玩家立即公开一张手牌。", "翻牌前或任意下注轮开始时", "每轮一次", "稀有", "逼迫强势玩家暴露信息，适合打断连续压迫。"],
  ["♠2", "spade", "沉默禁令", "指定一名玩家本轮不能使用技能。", "任意玩家准备使用技能前", "不能反制已生效技能", "普通", "留给手牌激进或技能储备明显的对手。"],
  ["♠3", "spade", "冻结回合", "指定一名玩家本轮不能加注。", "下注轮开始时", "仅影响本轮", "普通", "用于保护弱牌听牌，或阻断筹码优势玩家扩大底池。"],
  ["♠4", "spade", "强制弃牌", "指定一名玩家必须弃掉一张手牌并重新抽一张。", "翻牌前", "目标可选择弃哪张", "稀有", "制造不可预测性，尤其适合攻击已经读牌成功的玩家。"],
  ["♠5", "spade", "压制下注", "指定一名玩家本轮下注上限减半。", "任意下注轮开始时", "对 All in 无效", "普通", "压缩对方价值下注空间，降低被迫跟注压力。"],
  ["♠6", "spade", "封锁视野", "指定一名玩家本轮不能查看公共牌提示。", "公共牌揭示前", "仅限有主持提示规则时", "普通", "适合展览或主持人辅助局，削弱经验玩家优势。"],
  ["♠7", "spade", "延迟行动", "指定一名玩家本轮最后行动。", "行动顺序确定前", "不可连续指定同一玩家", "普通", "改变信息优势，打乱位置收益。"],
  ["♠8", "spade", "技能封印", "指定一名玩家下一回合无法抽取技能牌。", "本轮结算前", "不可叠加", "稀有", "长期压制关键对手，让下一轮节奏更干净。"],
  ["♠9", "spade", "强制跟注", "指定一名玩家本轮必须跟注一次。", "你下注后", "目标筹码不足时无效", "稀有", "配合强牌或诈唬，制造公开冲突。"],
  ["♠10", "spade", "全场禁言", "本轮所有玩家不能交流讨论。", "任意公共牌阶段开始时", "主持人执行", "传说", "关闭社交推理，迫使所有人回到个人判断。"],
  ["♠J", "spade", "审判时刻", "指定一名玩家公开两张手牌中的一张。", "翻牌后", "目标自行选择公开牌", "稀有", "适合在多人底池中降低信息噪声。"],
  ["♠Q", "spade", "女王命令", "指定两名玩家交换座位与行动顺序。", "新一轮开始前", "不改变筹码与手牌", "传说", "重写位置格局，适合削弱按钮位或保护短筹码。"],
  ["♠K", "spade", "国王统治", "本轮指定一名玩家，其所有技能无效。", "任意阶段开始时", "仅指定一人", "传说", "将最危险的变量从桌面移除。"],
  ["♥A", "heart", "第二人生", "弃牌后可强制重新回到本轮游戏。", "你弃牌后立即", "需主持确认底池状态", "传说", "保留戏剧性回场，适合误判或被压制后反打。"],
  ["♥2", "heart", "幸运重抽", "重新抽取一次技能牌，保留更优结果。", "抽牌完成后", "第二张必须立即决定", "普通", "稳定手感，让弱技能不至于破坏体验。"],
  ["♥3", "heart", "心灵感应", "偷看任意一名玩家的一张手牌。", "任意下注轮", "不可公开描述具体花色点数", "稀有", "适合建立读牌优势，也可诱导桌面心理战。"],
  ["♥4", "heart", "未来预知", "查看下一张公共牌。", "公共牌揭示前", "仅自己查看", "稀有", "提高跟注或弃牌质量，适合听牌玩家。"],
  ["♥5", "heart", "命运修正", "可要求重新发一张公共牌，全场生效。", "公共牌揭示后立即", "每局最多一次", "传说", "极高戏剧性，适合扭转全桌局势。"],
  ["♥6", "heart", "护盾屏障", "本轮免疫一次技能攻击。", "被指定为目标时", "不抵消全场效果", "普通", "作为防御保险，保住强牌和关键位置。"],
  ["♥7", "heart", "隐匿气息", "本轮你不能被指定为技能目标。", "任意阶段开始时", "已被指定后不可补开", "普通", "让自己暂时退出技能火力范围。"],
  ["♥8", "heart", "回血时刻", "返还本轮已投入的一半筹码。", "本轮失败时", "向下取整", "稀有", "降低失败代价，鼓励更大胆的跟注。"],
  ["♥9", "heart", "共感同步", "查看与你筹码最接近玩家的一张手牌。", "任意下注轮", "主持判断目标", "普通", "在势均力敌时取得微小但关键的信息差。"],
  ["♥10", "heart", "回溯机会", "重新执行上一轮自己的一个技能效果。", "新一轮开始时", "不可复制 Joker", "传说", "把上一轮成功策略转化为连续压迫。"],
  ["♥J", "heart", "真心时刻", "指定一名玩家必须诚实回答一个问题。", "任意交流阶段", "问题不可直接询问完整手牌", "稀有", "把社交博弈推到台前，适合聚会局。"],
  ["♥Q", "heart", "命运女神", "本轮你所有技能效果提升一级。", "你获得技能后", "仅影响自身技能", "传说", "配合多技能模式，形成高爆发窗口。"],
  ["♥K", "heart", "王者归来", "本局仅限一次，失败后立即复活并继续游戏。", "被淘汰时", "需保留最低筹码", "传说", "终局反转牌，适合制造压轴时刻。"],
  ["♦A", "diamond", "双倍下注", "本轮下注效果翻倍。", "你下注前", "需全场确认", "传说", "把强牌价值最大化，也可制造恐吓。"],
  ["♦2", "diamond", "偷取筹码", "随机获得一名玩家部分筹码。", "任意回合开始时", "金额由主持规则设定", "普通", "扰动筹码结构，适合拉近差距。"],
  ["♦3", "diamond", "赏金猎人", "指定目标玩家，若其本轮弃牌，你获得奖励筹码。", "翻牌前", "仅一个目标", "普通", "逼迫目标继续投入，提升冲突感。"],
  ["♦4", "diamond", "财富交换", "与指定玩家交换当前筹码数量。", "新一局开始前", "不可指定淘汰玩家", "传说", "高风险改命技能，适合短筹码翻盘。"],
  ["♦5", "diamond", "底池掠夺", "立即获得当前底池10%的筹码奖励。", "结算前", "不改变最终赢家", "稀有", "为劣势玩家提供即时收益。"],
  ["♦6", "diamond", "保险机制", "本轮失败时返还部分损失筹码。", "你跟注或加注前", "返还比例由模式决定", "普通", "支持冒险决策，减少保守弃牌。"],
  ["♦7", "diamond", "借贷协议", "向系统借取临时筹码，下轮必须偿还。", "任意下注前", "偿还失败则跳过抽技能", "稀有", "短期爆发工具，带来后续压力。"],
  ["♦8", "diamond", "利息增长", "若本轮获胜，额外获得奖励筹码。", "翻牌前", "仅胜利时触发", "普通", "奖励主动进攻，适合优势牌。"],
  ["♦9", "diamond", "筹码冻结", "指定一名玩家本轮不能追加下注。", "下注轮开始时", "不影响跟注", "普通", "限制对方攻击性，保护底池节奏。"],
  ["♦10", "diamond", "财富公开", "全体玩家公开当前筹码数量。", "任意回合开始时", "主持记录", "普通", "让桌面策略更透明，方便观众理解。"],
  ["♦J", "diamond", "资本压制", "你下注后，指定玩家必须跟注或弃牌。", "你下注后", "每轮一次", "稀有", "把对手推入二选一，提升压迫感。"],
  ["♦Q", "diamond", "财富女王", "立即获得一次免费加注机会。", "任意下注轮", "加注额度按房间规则", "稀有", "适合补足攻势，制造额外压力。"],
  ["♦K", "diamond", "赌场老板", "你可重新决定本轮盲注额度。", "新一局开始前", "需主持批准上限", "传说", "改变整局经济节奏，适合大型现场局。"],
  ["♣A", "club", "换牌大师", "与任意一名玩家交换一张手牌。", "翻牌前", "双方随机或主持确认", "传说", "重塑手牌命运，制造全桌高潮。"],
  ["♣2", "club", "镜像复制", "复制上一位玩家刚使用的技能。", "技能结算后立即", "不可复制 Joker", "稀有", "最佳反制节奏牌，借对方强度为己用。"],
  ["♣3", "club", "技能窃取", "偷取一名玩家当前持有的技能。", "对方未使用前", "每轮一次", "稀有", "直接抢夺关键资源，制造社交冲突。"],
  ["♣4", "club", "身份伪装", "本轮你可以伪装成另一位玩家身份行动。", "行动前", "主持宣布伪装规则", "普通", "适合展演局，强化角色扮演感。"],
  ["♣5", "club", "混乱洗牌", "随机交换全场两名玩家的一张手牌。", "翻牌前", "随机执行", "稀有", "桌面噪声制造器，让所有人重新评估局势。"],
  ["♣6", "club", "逆序时钟", "本轮行动顺序完全反转。", "行动顺序确定前", "仅一轮", "普通", "颠倒位置优势，制造意外窗口。"],
  ["♣7", "club", "技能反弹", "本轮首次对你使用的技能反弹给施放者。", "被指定为目标时", "不反弹全场效果", "稀有", "强防御反制，让攻击者承担风险。"],
  ["♣8", "club", "命运替身", "指定另一名玩家替你承受一次技能效果。", "你被技能命中时", "目标必须仍在本轮中", "稀有", "把危机转移成谈判筹码。"],
  ["♣9", "club", "黑客入侵", "随机查看系统隐藏的一项信息。", "任意阶段", "信息由主持抽取", "普通", "适合展览模式，增强赛博仪式感。"],
  ["♣10", "club", "全场重置", "所有玩家本轮技能失效并重新抽取。", "任意技能结算前", "每局一次", "传说", "清空混乱局面，重开战术牌池。"],
  ["♣J", "club", "小丑游戏", "随机让两名玩家交换全部手牌。", "翻牌前", "随机执行", "稀有", "高戏剧性扰动，适合观众局。"],
  ["♣Q", "club", "混沌女王", "全场随机抽取新技能并立即生效。", "任意阶段开始时", "主持逐一结算", "传说", "把整桌推入不可预测的高潮。"],
  ["♣K", "club", "世界重构", "本轮所有公共牌重新洗牌并重发。", "公共牌揭示后", "每局一次", "传说", "彻底改写牌面，终局反转感最强。"],
  ["🃏S", "joker", "命运作弊", "你可以直接指定自己想要的任意一张技能牌。", "抽牌后立即", "仅限一次", "传说", "精准拿到当前最需要的技能，适合终局前使用。"],
  ["🃏B", "joker", "规则改写", "你可以临时修改一条本局规则，并立即生效。", "任意阶段开始时", "主持拥有最终裁定权", "传说", "全场最强技能，用来制造最终 Boss 级转折。"]
].map(([mark, suit, name, effect, timing, limit, rarity, tactic]) => ({
  id: `${mark}-${name}`,
  mark,
  suit: suit as Suit,
  name,
  effect,
  timing,
  limit,
  rarity: rarity as Rarity,
  tactic
}));

const suitMeta = {
  spade: { label: "黑桃", tone: "控制 / 压制 / 博弈", icon: "♠", color: "text-champagne" },
  heart: { label: "红桃", tone: "恢复 / 情报 / 逆转", icon: "♥", color: "text-crimson" },
  diamond: { label: "方块", tone: "资源 / 筹码 / 利益", icon: "♦", color: "text-gold" },
  club: { label: "梅花", tone: "变化 / 混乱 / 操作", icon: "♣", color: "text-neon" },
  joker: { label: "Joker", tone: "改命 / 破局 / 规则", icon: "🃏", color: "text-white" }
};

function rarityClass(rarity: Rarity) {
  if (rarity === "传说") return "border-gold/70 bg-gold/10 text-champagne shadow-halo";
  if (rarity === "稀有") return "border-neon/45 bg-neon/10 text-neon";
  return "border-white/15 bg-white/5 text-white/75";
}

function randomCard() {
  const weighted = deck.flatMap((card) => {
    if (card.rarity === "传说") return [card];
    if (card.rarity === "稀有") return [card, card];
    return [card, card, card];
  });
  return weighted[Math.floor(Math.random() * weighted.length)];
}

export default function Home() {
  const [entered, setEntered] = useState(false);
  const [drawing, setDrawing] = useState(false);
  const [activeCard, setActiveCard] = useState<SkillCard>(deck[0]);
  const [openSuits, setOpenSuits] = useState<Record<Suit, boolean>>({
    spade: true,
    heart: false,
    diamond: false,
    club: false,
    joker: false
  });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 18 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 18 });

  const grouped = useMemo(() => {
    return deck.reduce<Record<Suit, SkillCard[]>>(
      (acc, card) => {
        acc[card.suit].push(card);
        return acc;
      },
      { spade: [], heart: [], diamond: [], club: [], joker: [] }
    );
  }, []);

  function drawSkill() {
    if (drawing) return;
    setDrawing(true);
    const next = randomCard();
    window.setTimeout(() => {
      setActiveCard(next);
      setDrawing(false);
    }, 1350);
  }

  function toggleSuit(suit: Suit) {
    setOpenSuits((current) => ({ ...current, [suit]: !current[suit] }));
  }

  return (
    <main
      className="critical-root relative min-h-screen overflow-hidden"
      onMouseMove={(event) => {
        mouseX.set(event.clientX - 160);
        mouseY.set(event.clientY - 160);
      }}
    >
      <div className="critical-backdrop" />
      <div className="version-watermark">V2 Immersive Loaded</div>
      <motion.div
        className="pointer-events-none fixed z-30 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        style={{ x: smoothX, y: smoothY }}
      />
      <div className="arena-grid pointer-events-none fixed inset-0" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent,rgba(0,0,0,0.76))]" />
      <div className="pointer-events-none fixed left-1/2 top-0 h-full w-px bg-gold/10" />

      <AnimatePresence>
        {!entered && (
          <motion.section
            className="scanline fixed inset-0 z-40 flex min-h-screen items-center justify-center overflow-hidden bg-void px-6"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(18px)" }}
            transition={{ duration: 0.8 }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(214,173,85,0.22),transparent_34%),radial-gradient(circle_at_50%_80%,rgba(143,29,37,0.36),transparent_38%)]" />
            <div className="pulse-ring absolute h-[34rem] w-[34rem] rounded-full border border-gold/20" />
            <div className="pulse-ring absolute h-[22rem] w-[22rem] rounded-full border border-crimson/30 [animation-delay:700ms]" />
            <motion.div
              className="relative mx-auto max-w-5xl text-center"
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <p className="mb-5 text-sm uppercase tracking-[0.5em] text-gold/80">
                Texas Hold'em x Skill System
              </p>
              <h1 className="font-display text-5xl font-black uppercase leading-none text-white sm:text-7xl lg:text-8xl">
                <span className="gold-text">Skill Poker</span>
                <br />
                Arena
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-white/72 sm:text-xl">
                Every Hand Can Change Destiny
              </p>
              <button
                className="metal group mt-12 inline-flex items-center gap-3 rounded-sm px-8 py-4 text-sm font-bold uppercase tracking-[0.32em] text-champagne transition hover:border-gold/70 hover:text-white"
                onClick={() => setEntered(true)}
              >
                <Play className="h-4 w-4 fill-current" />
                Enter The Game
                <Sparkles className="h-4 w-4 transition group-hover:rotate-12" />
              </button>
            </motion.div>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="relative z-10">
        <nav className="sticky top-0 z-20 border-b border-gold/10 bg-void/72 px-5 py-4 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
            <a className="font-display text-lg font-bold uppercase tracking-[0.24em] text-champagne" href="#home">
              SPA
            </a>
            <div className="hidden items-center gap-1 rounded-sm border border-white/10 bg-white/[0.03] p-1 text-xs uppercase tracking-[0.18em] text-white/60 md:flex">
              {["Home", "Draw", "Library"].map((item) => (
                <a className="rounded-sm px-4 py-2 transition hover:bg-gold/10 hover:text-champagne" href={`#${item.toLowerCase()}`} key={item}>
                  {item}
                </a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-neon">
              <CircleDot className="h-4 w-4 animate-pulse" />
              Live Table
            </div>
          </div>
        </nav>

        <section id="home" className="mx-auto flex min-h-[92vh] max-w-7xl items-center px-5 py-20">
          <div className="grid w-full items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 inline-flex items-center gap-3 border border-gold/20 bg-gold/10 px-4 py-2 text-xs uppercase tracking-[0.28em] text-gold">
                <RadioTower className="h-4 w-4" />
                Offline Poker Skill Engine
              </div>
              <h2 className="font-display text-5xl font-black uppercase leading-none text-white sm:text-7xl">
                The table is real.
                <span className="gold-text block">The rules are alive.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-white/68">
                为线下真实德州扑克牌桌提供技能抽取、技能触发、战局节奏和沉浸氛围。网站不发牌、不结算筹码，它负责让每一手牌都像进入一场高压竞技仪式。
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                {["技能抽取", "战报系统", "HUD 牌桌", "54 张技能牌"].map((item) => (
                  <span className="border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/75" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            <div className="hero-stage hud-corner rounded-sm">
              <div className="poker-table" />
              <div className="orbit">
                <span className="chip one" />
                <span className="chip two" />
              </div>
              <div className="orbit">
                <span className="chip three" />
              </div>
              <div className="floating-card left">A</div>
              <div className="floating-card right">K</div>
              <div className="floating-card bottom">J</div>
              <div className="energy-rail" />
              <div className="absolute left-6 top-6 border border-gold/20 bg-black/35 px-4 py-3 backdrop-blur">
                <p className="text-[10px] uppercase tracking-[0.24em] text-gold/70">Arena Signal</p>
                <p className="mt-1 text-sm text-white/78">Skill engine online</p>
              </div>
              <div className="absolute bottom-6 right-6 border border-neon/20 bg-black/35 px-4 py-3 text-right backdrop-blur">
                <p className="text-[10px] uppercase tracking-[0.24em] text-neon/80">Table Pulse</p>
                <p className="mt-1 text-sm text-white/78">Live ritual mode</p>
              </div>
            </div>

            <div className="hud-corner glass-panel relative overflow-hidden rounded-sm p-5 lg:col-span-2">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
              <SkillCardView card={activeCard} drawing={drawing} prominent />
            </div>
          </div>
        </section>

        <section id="draw" className="mx-auto max-w-7xl px-5 py-24">
          <SectionTitle icon={<Sparkles />} kicker="Skill Draw System" title="抽卡即开战" />
          <div className={`draw-ritual mt-10 ${drawing ? "is-drawing" : ""}`}>
            <div className="draw-gate" />
            <div className="draw-ring ring-one" />
            <div className="draw-ring ring-two" />
            <div className="draw-orb orb-left" />
            <div className="draw-orb orb-right" />
            <SkillCardView card={activeCard} drawing={drawing} />
            <button
              className="draw-button"
              disabled={drawing}
              onClick={drawSkill}
            >
              <Diamond className="h-5 w-5" />
              <span>{drawing ? "Revealing Fate" : "Draw Skill"}</span>
              <Sparkles className="h-5 w-5" />
            </button>
          </div>
        </section>

        <section id="library" className="border-y border-gold/10 bg-black/24 px-5 py-20">
          <div className="mx-auto max-w-7xl">
            <SectionTitle icon={<LibraryBig />} kicker="Skill Library" title="54 张技能图鉴" />
            <div className="mt-10 space-y-4">
              {(Object.keys(grouped) as Suit[]).map((suit) => (
                <div className="glass-panel overflow-hidden rounded-sm" key={suit}>
                  <button
                    className="group flex w-full flex-wrap items-center justify-between gap-4 px-5 py-5 text-left transition hover:bg-gold/10"
                    onClick={() => toggleSuit(suit)}
                  >
                    <div>
                      <p className={`font-display text-3xl ${suitMeta[suit].color}`}>{suitMeta[suit].icon} {suitMeta[suit].label}</p>
                      <p className="mt-1 text-sm text-white/50">{suitMeta[suit].tone}</p>
                    </div>
                    <div className="flex items-center gap-5">
                      <p className="text-xs uppercase tracking-[0.22em] text-gold/70">{grouped[suit].length} Cards</p>
                      <ChevronDown className={`h-5 w-5 text-gold transition ${openSuits[suit] ? "rotate-180" : ""}`} />
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {openSuits[suit] && (
                      <motion.div
                        className="grid gap-3 border-t border-white/10 p-5 sm:grid-cols-2 lg:grid-cols-3"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                      >
                        {grouped[suit].map((card) => (
                          <button
                            className="group border border-white/10 bg-white/[0.03] p-4 text-left transition hover:-translate-y-1 hover:border-gold/50 hover:bg-gold/10"
                            key={card.id}
                            onClick={() => {
                              setActiveCard(card);
                              document.querySelector("#draw")?.scrollIntoView({ behavior: "smooth" });
                            }}
                          >
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-display text-2xl text-white">{card.mark}</span>
                              <span className={`border px-2 py-1 text-[10px] ${rarityClass(card.rarity)}`}>{card.rarity}</span>
                            </div>
                            <p className="mt-3 text-lg font-bold text-champagne">{card.name}</p>
                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-white/56">{card.effect}</p>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>
        </section>

      </div>
    </main>
  );
}

function SectionTitle({ icon, kicker, title }: { icon: React.ReactNode; kicker: string; title: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-5">
      <div>
        <div className="mb-4 inline-flex items-center gap-3 text-xs uppercase tracking-[0.28em] text-gold">
          <span className="flex h-9 w-9 items-center justify-center border border-gold/30 bg-gold/10 [&_svg]:h-4 [&_svg]:w-4">
            {icon}
          </span>
          {kicker}
        </div>
        <h2 className="font-display text-4xl font-black uppercase text-white sm:text-5xl">{title}</h2>
      </div>
    </div>
  );
}

function SkillCardView({
  card,
  drawing,
  prominent = false
}: {
  card: SkillCard;
  drawing: boolean;
  prominent?: boolean;
}) {
  const meta = suitMeta[card.suit];
  return (
    <motion.div
      className={`card-face relative min-h-[34rem] overflow-hidden rounded-sm border border-gold/25 bg-[linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.02)),radial-gradient(circle_at_50%_0%,rgba(214,173,85,0.18),transparent_42%),#0c0b0f] p-6 shadow-card ${prominent ? "lg:min-h-[40rem]" : ""}`}
      animate={{ rotateY: drawing ? [0, 90, 180, 270, 360] : 0, scale: drawing ? [1, 1.03, 1] : 1 }}
      transition={{ duration: drawing ? 1.35 : 0.4, ease: "easeInOut" }}
    >
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute -right-24 -top-24 h-60 w-60 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -bottom-28 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-crimson/20 blur-3xl" />
      <div className="relative flex h-full min-h-[30rem] flex-col justify-between">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-gold/70">Skill Card</p>
            <p className={`mt-3 font-display text-5xl font-bold ${meta.color}`}>{card.mark}</p>
          </div>
          <span className={`border px-3 py-2 text-xs font-bold ${rarityClass(card.rarity)}`}>{card.rarity}</span>
        </div>
        <div className="my-8 flex items-center justify-center">
          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-gold/30 bg-black/30">
            <div className="pulse-ring absolute inset-3 rounded-full border border-gold/30" />
            <span className={`font-display text-7xl ${meta.color}`}>{meta.icon}</span>
          </div>
        </div>
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-white/42">{meta.label} · {meta.tone}</p>
          <h3 className="mt-3 font-display text-4xl font-black text-white">{card.name}</h3>
          <p className="mt-4 text-lg leading-8 text-champagne/82">{card.effect}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            <InfoPill label="Timing" value={card.timing} />
            <InfoPill label="Limit" value={card.limit} />
            <InfoPill label="Tactic" value={card.tactic} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function InfoPill({ label, value }: { label: string; value: string }) {
  return (
    <div className="border border-white/10 bg-white/[0.04] p-3">
      <p className="text-[10px] uppercase tracking-[0.2em] text-gold/65">{label}</p>
      <p className="mt-2 text-xs leading-5 text-white/68">{value}</p>
    </div>
  );
}

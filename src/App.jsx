import React from "react";
import { motion } from "framer-motion";
import { QRCodeSVG } from "qrcode.react";
import {
  Bot,
  Gamepad2,
  Download,
  Signal,
  Sparkles,
  Flame,
  FerrisWheel,
  QrCode,
  ArrowUpRight,
} from "lucide-react";

const SURVEY_URL = "https://forms.gle/Wy4jrEGLz3GcPDZn7";
const APK_URL = "https://github.com/m-dudash/LangFire/releases/download/LF/langfire_app.apk";
const LOGO_SRC = "/langfire-logo.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0 },
};

const translations = {
  en: {
    navSurvey: "Take Survey",
    badge: "Android Release Live",
    headline: "Master Languages Through Play.",
    subheadline:
      "Meet LangFire-your Slovak and Dutch vocabulary trainer with AI voice for words and phrases, gamified streaks, and smart rewards.",
    download: "Download APK",
    explore: "Explore Features",
    surveyNow: "Take 2-min Survey",
    qrSurveyTitle: "Survey QR",
    qrSurveyText: "Scan to open the survey instantly",
    qrDownloadTitle: "APK QR",
    qrDownloadText: "Scan to open APK download",
    qrTapText: "Open",
    dashboardLabel: "Vocabulary Path",
    dailyLabel: "Daily Goal",
    dailyText: "30 correct answers",
    currentLabel: "Current Level",
    currentText: "A1 to B2",
    surveyTag: "Community Input",
    surveyTitle: "Shape the Future of LangFire",
    surveyText:
      "Tell us what makes language learning addictive and useful. We are building every release with player feedback.",
    surveyCta: "Take Survey",
    rights: "All rights reserved.",
    author: "Author: Michailo M. Dudash. Bachelor thesis: UKF 2026.",
    featureCards: [
      {
        icon: Bot,
        title: "AI Voice for Words and Phrases",
        text: "Use AI-powered voice playback for accurate pronunciation of vocabulary and useful everyday phrases.",
      },
      {
        icon: Gamepad2,
        title: "Gamified Learning Environment",
        text: "Stay motivated with streaks, rewards, and progress loops designed to make daily practice engaging.",
      },
      {
        icon: Signal,
        title: "Forgetting-Curve Learning System",
        text: "Train with repetition timing inspired by memory forgetting curves to retain Slovak and Dutch vocabulary longer.",
      },
    ],
  },
  ru: {
    navSurvey: "Пройти опрос",
    badge: "Android релиз доступен",
    headline: "Осваивай языки через игру.",
    subheadline:
      "LangFire - тренажер лексики словацкого и нидерландского с AI-озвучкой слов и фраз, геймификацией и умными наградами.",
    download: "Скачать APK",
    explore: "Смотреть функции",
    surveyNow: "Пройти опрос за 2 минуты",
    qrSurveyTitle: "QR опроса",
    qrSurveyText: "Сканируйте, чтобы сразу открыть опрос",
    qrDownloadTitle: "QR APK",
    qrDownloadText: "Сканируйте, чтобы открыть загрузку APK",
    qrTapText: "Открыть",
    dashboardLabel: "Путь по лексике",
    dailyLabel: "Ежедневная цель",
    dailyText: "30 правильных ответов",
    currentLabel: "Текущий уровень",
    currentText: "A1 до B2",
    surveyTag: "Мнение сообщества",
    surveyTitle: "Повлияйте на будущее LangFire",
    surveyText:
      "Расскажите, что делает изучение языка полезным и увлекательным. Каждый релиз мы развиваем по отзывам пользователей.",
    surveyCta: "Пройти опрос",
    rights: "Все права защищены.",
    author: "Author: Michailo M. Dudash. Bachelor thesis: UKF 2026.",
    featureCards: [
      {
        icon: Bot,
        title: "AI озвучка слов и фраз",
        text: "Слушайте корректное произношение лексики и полезных фраз с помощью AI-озвучки.",
      },
      {
        icon: Gamepad2,
        title: "Геймифицированная среда обучения",
        text: "Поддерживайте мотивацию через стрики, награды и игровые механики ежедневной практики.",
      },
      {
        icon: Signal,
        title: "Эффективное обучение по кривой забывания",
        text: "Тренируйтесь по интервальным повторам, чтобы лучше закреплять словацкую и нидерландскую лексику.",
      },
    ],
  },
};

function MotionSection({ children, className = "", delay = 0, ...props }) {
  return (
    <motion.section
      {...props}
      className={className}
      variants={fadeInUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
    >
      {children}
    </motion.section>
  );
}

function QrCodeCard({ title, subtitle, tapText, url, className = "" }) {
  const qrValue = React.useMemo(() => {
    if (/^https?:\/\//i.test(url)) {
      return url;
    }

    if (typeof window !== "undefined") {
      return new URL(url, window.location.origin).toString();
    }

    return url;
  }, [url]);

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noreferrer"
      aria-label={title}
      className={`group relative flex flex-col overflow-hidden rounded-4xl border border-orange-200/70 bg-gradient-to-br from-white/95 via-orange-50/95 to-amber-50/90 p-4 backdrop-blur-xl shadow-glass transition ${className}`}
      whileHover={{ y: -4, rotate: -0.5 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(249,115,22,0.25),_transparent_55%)]" />
      <motion.div
        className="pointer-events-none absolute -right-8 -top-10 h-24 w-24 rounded-full bg-orange-300/40 blur-2xl"
        animate={{ x: [0, 8, 0], y: [0, -4, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative z-10 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-charcoal">{title}</p>
          <p className="mt-1 text-xs text-slate-600">{subtitle}</p>
        </div>
        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-sm">
          <QrCode className="h-4 w-4" />
        </span>
      </div>

      <div className="relative z-10 mt-3 flex w-full justify-center rounded-3xl border border-orange-200/80 bg-gradient-to-br from-orange-100 to-white p-3 shadow-inner">
        <div className="pointer-events-none absolute inset-2 rounded-2xl border border-orange-200/70" />
        <QRCodeSVG
          value={qrValue}
          size={132}
          bgColor="#fffaf5"
          fgColor="#1f2937"
          level="H"
          includeMargin={true}
          title={title}
          imageSettings={{
            src: LOGO_SRC,
            height: 24,
            width: 24,
            excavate: true,
          }}
        />
      </div>

      <div className="relative z-10 mt-3 inline-flex items-center gap-1 text-[11px] font-semibold text-orange-700">
        <span>{tapText}</span>
        <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
      </div>
    </motion.a>
  );
}

export default function App() {
  const detectedLang = React.useMemo(() => {
    const locale = typeof navigator !== "undefined" ? navigator.language.toLowerCase() : "en";
    if (locale.startsWith("ru") || locale.startsWith("uk")) {
      return "ru";
    }
    return "en";
  }, []);

  const [lang, setLang] = React.useState(detectedLang);
  const t = translations[lang];

  return (
    <div className="min-h-screen overflow-x-hidden bg-hero-radial">
      <header className="sticky top-0 z-50 border-b border-orange-100/80 bg-white/75 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-4 md:px-8">
          <a href="#top" className="inline-flex items-center gap-2 self-start font-display text-lg font-bold text-charcoal">
            <img
              src={LOGO_SRC}
              alt="LangFire logo"
              width="40"
              height="40"
              className="h-10 w-10 shrink-0 rounded-lg object-cover"
            />
            <span>LangFire</span>
          </a>
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="inline-flex min-w-[104px] items-center justify-center rounded-full border border-orange-200 bg-white/80 px-2 py-1.5">
              <button
                type="button"
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  lang === "en" ? "bg-orange-500 text-white" : "text-slate-600 hover:bg-orange-100"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang("ru")}
                className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  lang === "ru" ? "bg-orange-500 text-white" : "text-slate-600 hover:bg-orange-100"
                }`}
              >
                RU
              </button>
            </div>
            <a
              href="#survey"
              className="rounded-full border border-orange-200 px-2.5 py-1.5 text-xs font-semibold text-orange-700 transition hover:border-orange-400 hover:bg-orange-100 sm:px-4 sm:py-2 sm:text-sm"
            >
              {t.navSurvey}
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="relative">
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[38rem] bg-gradient-to-b from-orange-100/75 via-white/10 to-transparent" />

        <MotionSection className="mx-auto grid w-full max-w-6xl gap-10 px-5 pb-20 pt-14 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:pt-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange-700 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5" />
              {t.badge}
            </span>
            <h1 className="mt-5 max-w-xl font-display text-4xl font-extrabold leading-tight text-charcoal sm:text-5xl lg:text-6xl">
              {t.headline}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
              {t.subheadline}
            </p>

            <div className="mt-6 rounded-3xl border border-orange-300 bg-gradient-to-r from-orange-100 to-red-100 p-4 shadow-md">
              <p className="text-sm font-semibold text-charcoal">{t.surveyTitle}</p>
              <p className="mt-1 text-xs text-slate-700">{t.surveyText}</p>
              <a
                href={SURVEY_URL}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-full bg-charcoal px-4 py-2 text-xs font-bold text-white transition hover:opacity-90"
              >
                {t.surveyNow}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={APK_URL}
                className="inline-flex animate-glowPulse items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-red-500 px-6 py-3 text-sm font-bold text-white shadow-glow transition hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" />
                {t.download}
              </a>
              <a
                href="#features"
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-orange-300 hover:text-orange-700"
              >
                {t.explore}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

          </div>

          <div className="relative flex items-center justify-center">
            <div className="absolute -left-2 -top-6 h-28 w-28 rounded-full bg-orange-300/40 blur-2xl" />
            <div className="absolute -bottom-4 right-0 h-36 w-36 rounded-full bg-red-400/30 blur-3xl" />

            <motion.div
              className="relative flex h-[440px] w-full max-w-sm items-center justify-center rounded-[2.3rem] border border-white/70 bg-white/60 p-3 shadow-glass backdrop-blur-xl"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div className="relative h-full w-full overflow-visible rounded-[1.9rem] bg-gradient-to-br from-orange-500 via-orange-400 to-red-500 p-5 text-white">
                <div className="pointer-events-none absolute inset-0 rounded-[1.9rem] bg-[radial-gradient(circle_at_20%_12%,_rgba(255,255,255,0.34),_transparent_42%),radial-gradient(circle_at_85%_85%,_rgba(0,0,0,0.16),_transparent_46%)]" />
                <div className="absolute right-[-30px] top-[-50px] h-40 w-40 rounded-full bg-white/20 blur-xl" />
                <div className="absolute bottom-[-18px] left-[-25px] h-36 w-36 rounded-full bg-black/15 blur-2xl" />
                <motion.div
                  className="absolute left-3 top-24 h-[2px] w-40 rounded-full bg-white/45"
                  animate={{ x: [-90, 120, -90], opacity: [0, 0.9, 0] }}
                  transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute right-7 top-16 h-14 w-14 rounded-2xl border border-white/40 bg-white/20"
                  animate={{ rotate: [0, 8, 0], y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute bottom-20 left-6 h-20 w-20 rounded-[1.4rem] border border-white/35 bg-white/20"
                  animate={{ rotate: [0, -10, 0], y: [0, 7, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  className="absolute right-5 top-5 rounded-full border border-white/40 bg-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/90"
                  animate={{ y: [0, -4, 0], scale: [1, 1.03, 1] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                >
                  Hot Streak
                </motion.div>
                <motion.div
                  className="pointer-events-none absolute -right-5 bottom-2 z-0"
                  animate={{ rotate: [-8, 6, -8], y: [0, -5, 0] }}
                  transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Flame className="h-32 w-32 text-amber-100/50 drop-shadow-[0_0_22px_rgba(255,255,255,0.28)]" strokeWidth={1.4} />
                </motion.div>
                <motion.div
                  className="pointer-events-none absolute left-4 top-28 z-0 flex h-14 w-14 items-center justify-center rounded-2xl border border-amber-100/55 bg-gradient-to-br from-amber-300/45 to-orange-500/35 shadow-[0_0_24px_rgba(251,146,60,0.4)] backdrop-blur-sm"
                  animate={{ rotate: [0, 10, 0], scale: [1, 1.06, 1], y: [0, -4, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Flame className="h-8 w-8 text-amber-50 drop-shadow-[0_0_10px_rgba(255,255,255,0.35)]" strokeWidth={1.8} />
                </motion.div>
                <motion.div
                  className="pointer-events-none absolute left-24 bottom-6 z-0 flex h-16 w-16 items-center justify-center rounded-full border border-white/45 bg-white/18 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.15)]"
                  animate={{ rotate: [0, 45, 0], scale: [1, 1.1, 1] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                >
                  <FerrisWheel className="h-10 w-10 text-amber-50/95 drop-shadow-[0_0_12px_rgba(255,255,255,0.4)]" strokeWidth={1.5} />
                </motion.div>

                <div className="relative z-10 mt-2">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/80">{t.dashboardLabel}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <p className="font-display text-2xl font-bold">14 Day Fire Streak</p>
                    <span className="rounded-full border border-amber-100/60 bg-white/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.15em] text-amber-50">
                      Legend
                    </span>
                  </div>
                </div>
                <div className="relative z-10 mt-8 rounded-3xl bg-white/16 p-4 backdrop-blur-sm">
                  <p className="text-xs text-white/85">{t.dailyLabel}</p>
                  <p className="mt-1 text-sm font-semibold">{t.dailyText}</p>
                </div>
                <div className="relative z-10 mt-5 flex items-end justify-between">
                  <div>
                    <p className="text-xs text-white/80">{t.currentLabel}</p>
                    <p className="text-xl font-bold">{t.currentText}</p>
                  </div>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs">+420 XP</span>
                </div>

              </div>
            </motion.div>
          </div>

          <div className="hidden lg:col-span-2 lg:mx-auto lg:grid lg:w-fit lg:grid-cols-2 lg:gap-5">
            <QrCodeCard
              title={t.qrSurveyTitle}
              subtitle={t.qrSurveyText}
              tapText={t.qrTapText}
              url={SURVEY_URL}
              className="min-h-[220px]"
            />
            <QrCodeCard
              title={t.qrDownloadTitle}
              subtitle={t.qrDownloadText}
              tapText={t.qrTapText}
              url={APK_URL}
              className="min-h-[220px]"
            />
          </div>

        </MotionSection>

        <MotionSection id="features" className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8">
          <div className="grid gap-5 md:grid-cols-3">
            {t.featureCards.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.article
                  key={feature.title}
                  className="rounded-4xl border border-white/65 bg-white/70 p-6 shadow-glass backdrop-blur-md"
                  variants={fadeInUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                >
                  <div className="inline-flex rounded-2xl bg-gradient-to-br from-orange-400 to-red-500 p-3 text-white shadow-md">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-charcoal">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{feature.text}</p>
                </motion.article>
              );
            })}
          </div>
        </MotionSection>

        <MotionSection id="survey" className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8" delay={0.05}>
          <div className="relative overflow-hidden rounded-4xl border-2 border-orange-300 bg-charcoal px-6 py-12 text-white shadow-glow md:px-10">
            <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-orange-500/25 blur-3xl" />
            <div className="absolute -left-10 bottom-0 h-36 w-36 rounded-full bg-red-500/30 blur-3xl" />
            <p className="relative z-10 text-xs uppercase tracking-[0.2em] text-orange-300">{t.surveyTag}</p>
            <h2 className="relative z-10 mt-3 max-w-2xl font-display text-3xl font-bold leading-tight md:text-4xl">
              {t.surveyTitle}
            </h2>
            <p className="relative z-10 mt-3 max-w-2xl text-sm text-slate-300 md:text-base">
              {t.surveyText}
            </p>
            <a
              href={SURVEY_URL}
              target="_blank"
              rel="noreferrer"
              className="relative z-10 mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-orange-400 to-red-500 px-5 py-3 text-sm font-bold text-white shadow-glow transition hover:scale-[1.02]"
            >
              {t.surveyCta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </MotionSection>
      </main>

      <footer className="border-t border-orange-100 bg-white/90">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-slate-600 md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {new Date().getFullYear()} LangFire. {t.rights}</p>
          <p>{t.author}</p>
        </div>
      </footer>
    </div>
  );
}

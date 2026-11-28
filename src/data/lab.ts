// Small personal AI tools and experiments, shown in the "Lab" strip.

import { asset } from "../lib/asset";
import type { VisualKey } from "./work";

export interface LabItem {
  id: string;
  title: string;
  summary: string;
  stack: string[];
  image?: { src: string; alt: string; fit?: "cover" | "contain" };
  visual?: VisualKey;
  link?: { label: string; href: string };
  status?: string;
}

export const lab: LabItem[] = [
  {
    id: "quiz-bot",
    title: "Daily quiz bot",
    summary:
      "I text it what I learn; it turns each note into a flashcard and quizzes me every morning on Telegram, grading free-text answers and bringing back the cards I miss.",
    stack: ["Cloudflare Workers", "Workers AI", "Groq", "Llama 3.3 70B", "KV"],
    image: {
      src: asset("lab/quiz-bot.webp"),
      alt: "Slide: I built a Telegram bot that turns my notes into a daily quiz",
    },
    status: "In daily use · $0 a month",
  },
  {
    id: "reel-transcriber",
    title: "Reel-to-text bot",
    summary:
      "Share an Instagram reel to a Telegram bot and get the caption, a speech transcript and the on-screen text back, ready to paste into Claude. Runs locally on my laptop's GPU.",
    stack: ["Python", "faster-whisper", "RapidOCR", "yt-dlp", "Telegram"],
    visual: "reel-transcriber",
    status: "In daily use · fully local",
  },
  {
    id: "panino-maker",
    title: "Panino Maker",
    summary:
      "An Android app that reads the discounted, soon-to-expire food at a nearby supermarket and uses an AI pipeline to drop non-food items, translate product names and invent a panino from what you pick.",
    stack: ["React Native", "Expo", "Gemini", "Supabase"],
    image: {
      src: asset("lab/panino-maker.webp"),
      alt: "Panino Maker ingredient picker on a phone",
      fit: "contain",
    },
    link: { label: "GitHub", href: "https://github.com/LeoItaly/panini-app" },
  },
  {
    id: "android-pipeline",
    title: "Local Android deploy pipeline",
    summary:
      "Claude Code skill files that build, sign, install and update my local Android apps, with checkpoints after every step and recovery paths for each way it can fail.",
    stack: ["Claude Code", "Skills", "Gradle", "ADB"],
    visual: "android-pipeline",
    link: { label: "GitHub", href: "https://github.com/LeoItaly/local-android-app" },
  },
];

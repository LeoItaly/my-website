import type { VisualKey } from "../../data/work";
import Flow from "./Flow";
import ChatMock from "./ChatMock";

interface VisualProps {
  name: VisualKey;
  compact?: boolean;
  className?: string;
}

/** Code-drawn visuals for work that can't (or shouldn't) be shown as screenshots. */
const Visual = ({ name, compact, className }: VisualProps) => {
  switch (name) {
    case "magventure-pipeline":
      return (
        <Flow
          compact={compact}
          className={className}
          title="How a department agent works"
          steps={[
            { label: "Inbox or documents" },
            { label: "Agent drafts from approved sources" },
            { label: "Flags conflicts, never invents" },
            { label: "A person reviews and approves", emphasis: true },
            { label: "Sent or filed" },
            { label: "Owned by the department" },
          ]}
          note="I build it, train the team and hand it to a named owner, so it keeps running without me."
        />
      );
    case "magventure-screening":
      return (
        <Flow
          compact={compact}
          className={className}
          title="Literature screening for regulatory reports"
          steps={[
            { label: "Batch of ~50 papers" },
            { label: "Include / exclude / human review, with a reason" },
            { label: "Person approves", emphasis: true },
            { label: "Find approved full texts" },
            { label: "Extract evidence into the review table" },
            { label: "Person approves", emphasis: true },
          ]}
          note="Every decision carries its reason, so the review can be checked line by line."
        />
      );
    case "candidcheck-pipeline":
      return (
        <Flow
          compact={compact}
          className={className}
          title="Shipping with Claude Code"
          steps={[
            { label: "Roadmap item" },
            { label: "Build session, own worktree" },
            { label: "Fresh session verifies", emphasis: true },
            { label: "Merge" },
            { label: "5 parallel audit legs" },
            { label: "Regression gate" },
            { label: "Deploy + release tag" },
          ]}
          note="31 project skills encode each step, so every change goes through the same process."
        />
      );
    case "android-pipeline":
      return (
        <Flow
          compact={compact}
          className={className}
          title="Deploy skill"
          steps={[
            { label: "Build" },
            { label: "Sign" },
            { label: "Install" },
            { label: "Verify", emphasis: true },
            { label: "Update" },
          ]}
          note="A checkpoint after every step, and a recovery path for each way it can fail."
        />
      );
    case "vidapiena-chat":
      return (
        <ChatMock
          compact={compact}
          className={className}
          title="Tour assistant"
          subtitle="WhatsApp · illustration, invented messages"
          messages={[
            { from: "user", text: "Hi! Is the favela tour free this Saturday for two of us?" },
            {
              from: "bot",
              text: "Ciao! Yes, Saturday morning still has seats. Shall I book two? I just need your names.",
            },
            { from: "user", text: "Voice note · 0:06", voice: true },
            { from: "event", text: "Booked in Bókun · 2 guests · Saturday" },
            {
              from: "bot",
              text: "Done, Marco and Giulia! Your confirmation is on its way by email. See you at the meeting point.",
            },
          ]}
        />
      );
    case "reel-transcriber":
      return (
        <ChatMock
          compact={compact}
          className={className}
          title="Reel Text Bot"
          subtitle="Telegram · runs on my laptop"
          messages={[
            { from: "user", text: "instagram.com/reel/…" },
            {
              from: "bot",
              text: "Caption: 3 habits for coding agents\nSpeech: “Make it plan first…”\nOn screen: PLAN → BUILD → VERIFY",
            },
          ]}
        />
      );
  }
};

export default Visual;

import { Mic } from "lucide-react";

export interface ChatMessage {
  from: "user" | "bot" | "event";
  text: string;
  voice?: boolean;
}

interface ChatMockProps {
  title: string;
  subtitle: string;
  messages: ChatMessage[];
  compact?: boolean;
  className?: string;
}

/** Illustrative chat with invented messages: shows how an assistant behaves without exposing real customers. */
const ChatMock = ({ title, subtitle, messages, compact = false, className = "" }: ChatMockProps) => (
  <figure
    className={`flex w-full flex-col overflow-hidden rounded-xl border border-line bg-surface ${
      compact ? "aspect-[16/10]" : "min-h-[320px] md:aspect-[16/10]"
    } ${className}`}
    aria-label={`${title} (illustration with invented messages)`}
  >
    <div className={`flex items-center gap-3 border-b border-line bg-raised ${compact ? "px-3 py-1.5" : "px-4 py-2.5"}`}>
      <span aria-hidden className={`shrink-0 rounded-full bg-signal/80 ${compact ? "h-5 w-5" : "h-7 w-7"}`} />
      <div className="min-w-0 leading-tight">
        <p className="truncate text-[0.88rem] font-medium text-ink">{title}</p>
        <p className="truncate text-[0.72rem] text-faint">{subtitle}</p>
      </div>
    </div>
    <ol className={`flex flex-1 flex-col justify-end gap-2 overflow-hidden ${compact ? "p-3" : "p-4 sm:p-6"}`}>
      {messages.map((m, i) =>
        m.from === "event" ? (
          <li key={i} className="self-center rounded-full border border-line bg-bg px-3 py-1 font-mono text-[0.7rem] text-muted">
            {m.text}
          </li>
        ) : (
          <li
            key={i}
            className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2 ${
              compact ? "text-[0.76rem] leading-5" : "text-[0.9rem] leading-6"
            } ${
              m.from === "user"
                ? "self-end rounded-br-md bg-signal/15 text-ink"
                : "self-start rounded-bl-md border border-line bg-bg text-ink"
            }`}
          >
            {m.voice ? (
              <span className="inline-flex items-center gap-2 text-muted">
                <Mic aria-hidden className="h-3.5 w-3.5 text-signal" />
                {m.text}
              </span>
            ) : (
              m.text
            )}
          </li>
        )
      )}
    </ol>
  </figure>
);

export default ChatMock;

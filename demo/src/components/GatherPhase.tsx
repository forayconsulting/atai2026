import { useState, useRef, useEffect } from "react";
import type { Question, QAResponse } from "../types";

// Initial question to kick off the conversation
const initialQuestion: Question = {
  id: "process-description",
  type: "text",
  question:
    "Describe a business process or workflow you do regularly. Don't worry about structure. Just tell me how you actually do it, step by step.",
  placeholder:
    "e.g., Every Monday I pull timesheets from Harvest, reconcile them against the SOW, calculate the burndown, draft an invoice, and send a status update to the client...",
};

interface Message {
  role: "assistant" | "user";
  content: string;
  question?: Question;
}

export function GatherPhase({
  onComplete,
}: {
  onComplete: (responses: QAResponse[]) => void;
}) {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: initialQuestion.question, question: initialQuestion },
  ]);
  const [responses, setResponses] = useState<QAResponse[]>([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currentInput]);

  const currentQuestion = messages.filter((m) => m.question).pop()?.question;

  const handleSubmit = async (answer?: string) => {
    const value = answer ?? currentInput.trim();
    if (!value || !currentQuestion) return;

    const newResponse: QAResponse = {
      questionId: currentQuestion.id,
      answer: value,
    };
    const updatedResponses = [...responses, newResponse];
    setResponses(updatedResponses);

    // Add user message
    setMessages((prev) => [...prev, { role: "user", content: value }]);
    setCurrentInput("");
    setIsThinking(true);

    // TODO: Replace with actual API call to get next question from Claude
    // For now, simulate follow-up questions
    await new Promise((r) => setTimeout(r, 1500));

    const followUps = getFollowUpQuestion(updatedResponses.length);
    if (followUps) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: followUps.question, question: followUps },
      ]);
      setIsThinking(false);
    } else {
      // Done gathering
      setIsThinking(false);
      onComplete(updatedResponses);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="flex min-h-screen flex-col pt-20">
      <div className="mx-auto w-full max-w-2xl flex-1 px-6 pb-32">
        {/* Phase header */}
        <div className="mb-8 pt-8">
          <div className="mb-2 font-mono text-xs font-semibold tracking-widest text-phase-gather uppercase">
            Phase 01 // Gather
          </div>
          <h2 className="text-2xl font-bold text-text-primary">
            Tell me about your process
          </h2>
          <p className="mt-2 text-sm text-text-secondary">
            I'll ask a few questions to understand how you work. Answer
            naturally.
          </p>
        </div>

        {/* Messages */}
        <div className="space-y-6">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-5 py-3.5 ${
                  msg.role === "user"
                    ? "bg-surface-3 text-text-primary"
                    : "border border-border bg-surface-1 text-text-primary"
                }`}
              >
                {msg.role === "assistant" && (
                  <div className="mb-1.5 flex items-center gap-2">
                    <div className="h-1.5 w-1.5 rounded-full bg-phase-gather" />
                    <span className="font-mono text-[10px] font-medium tracking-wider text-text-tertiary uppercase">
                      Process Analyst
                    </span>
                  </div>
                )}
                <p className="text-[15px] leading-relaxed">{msg.content}</p>

                {/* Choice buttons */}
                {msg.question?.type === "choice" &&
                  i === messages.length - 1 &&
                  !isThinking && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {msg.question.options?.map((opt) => (
                        <button
                          key={opt}
                          onClick={() => handleSubmit(opt)}
                          className="rounded-lg border border-border bg-surface-2 px-4 py-2 text-sm font-medium text-text-primary transition-all hover:border-phase-gather hover:bg-surface-3"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            </div>
          ))}

          {/* Thinking indicator */}
          {isThinking && (
            <div className="flex justify-start">
              <div className="rounded-2xl border border-border bg-surface-1 px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 animate-pulse rounded-full bg-phase-gather" />
                  <div className="h-2 w-2 animate-pulse rounded-full bg-phase-gather [animation-delay:150ms]" />
                  <div className="h-2 w-2 animate-pulse rounded-full bg-phase-gather [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area - fixed at bottom */}
      {currentQuestion?.type === "text" && !isThinking && (
        <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-surface-0/80 backdrop-blur-xl">
          <div className="mx-auto max-w-2xl px-6 py-4">
            <div className="flex items-end gap-3 rounded-xl border border-border bg-surface-1 px-4 py-3 focus-within:border-phase-gather">
              <textarea
                ref={textareaRef}
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={currentQuestion.placeholder ?? "Type your answer..."}
                rows={1}
                className="max-h-32 flex-1 resize-none bg-transparent text-[15px] text-text-primary outline-none placeholder:text-text-tertiary"
              />
              <button
                onClick={() => handleSubmit()}
                disabled={!currentInput.trim()}
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-phase-gather text-white transition-opacity disabled:opacity-30"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.5 10.5L12 3m0 0l7.5 7.5M12 3v18"
                  />
                </svg>
              </button>
            </div>
            <p className="mt-2 text-center font-mono text-[10px] text-text-tertiary">
              Press Enter to send, Shift+Enter for new line
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// Placeholder follow-up questions until we wire up the API
function getFollowUpQuestion(responseCount: number): Question | null {
  const questions: Question[] = [
    {
      id: "frequency",
      type: "choice",
      question: "How often do you go through this process?",
      options: ["Daily", "Weekly", "Monthly", "Ad-hoc / as needed"],
    },
    {
      id: "tools",
      type: "text",
      question:
        "What tools or systems do you use during this process? Think about where data lives, where you communicate, and where work gets delivered.",
      placeholder: "e.g., Google Sheets, Slack, email, Jira, a CRM...",
    },
    {
      id: "pain-points",
      type: "text",
      question:
        "What's the most tedious or error-prone part of this process? Where do things break down or slow down?",
      placeholder:
        "e.g., Reconciling the data takes forever, I always miss something when...",
    },
    {
      id: "audience",
      type: "choice",
      question: "Who receives the output of this process?",
      options: [
        "Internal team",
        "Leadership / executives",
        "External clients",
        "Multiple audiences",
      ],
    },
  ];

  if (responseCount > questions.length) return null;
  return questions[responseCount - 1] ?? null;
}

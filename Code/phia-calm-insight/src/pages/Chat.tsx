import { useState } from "react";
import { Send, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

interface Message {
  id: number;
  role: "user" | "assistant";
  content: string;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm PHIA, your personal health companion. How are you feeling today?",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    // Mock response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: messages.length + 2,
        role: "assistant",
        content: "I understand. Let me help you with that. Based on your recent data, I notice some interesting patterns...",
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1000);

    setInput("");
  };

  return (
    <div className="max-w-4xl mx-auto px-4 h-[calc(100vh-12rem)] flex flex-col">
      {/* Header */}
      <div className="text-center mb-6 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 mb-2">
          <Heart className="w-6 h-6 text-primary animate-pulse-gentle" fill="currentColor" />
          <h1 className="text-2xl font-semibold">Chat with PHIA</h1>
        </div>
        <p className="text-sm text-muted-foreground">Ask me anything about your health</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4">
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={`flex ${message.role === "user" ? "justify-end" : "justify-start"} animate-fade-in-up`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <Card
              className={`max-w-[80%] p-4 ${
                message.role === "user"
                  ? "bg-primary text-primary-foreground"
                  : "bg-card shadow-soft"
              }`}
            >
              <p className="text-sm leading-relaxed">{message.content}</p>
            </Card>
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="flex gap-2 pb-4">
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your message..."
          className="flex-1 rounded-2xl"
        />
        <Button
          onClick={handleSend}
          size="icon"
          className="rounded-2xl bg-primary hover:bg-primary/90 transition-smooth"
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
};

export default Chat;

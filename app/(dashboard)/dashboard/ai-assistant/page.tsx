import { DashboardAI } from "@/components/ai/dashboard-ai";

export default function AIAssistantPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">AI Assistant</h1>
        <p className="text-muted-foreground mt-1">
          Your intelligent co-pilot for creating content, cover letters, and managing your business.
        </p>
      </div>

      <DashboardAI />
    </div>
  );
}

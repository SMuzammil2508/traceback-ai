import ChatWindow from '@/components/ChatWindow';
import ChecklistSidebar from '@/components/ChecklistSidebar';

export default function OnboardingPage() {
  const MOCK_USER_ID = "31f5faac-6e97-4012-8807-8b14faff874e"; // Replacing with the ID from previous step

  return (
    <main className="flex h-screen bg-white">
      <div className="flex-1 flex flex-col">
        <header className="p-4 border-b font-bold text-blue-600 text-xl bg-white sticky top-0">Traceback.ai // Agentic Onboarding</header>
        <ChatWindow userId={MOCK_USER_ID} />
      </div>
      <ChecklistSidebar userId={MOCK_USER_ID} />
    </main>
  );
}

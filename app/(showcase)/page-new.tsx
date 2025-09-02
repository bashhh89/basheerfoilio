import { HireMeButton } from "@/components/hire-me-button";

export default function NewHomePage() {
  return (
    <>
      <main className="min-h-screen bg-[rgb(18,18,18)] text-white p-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">
            Ahmad Basheer - AI Automation Architect
          </h1>
          <p className="text-xl mb-8">
            Former recruitment director turned AI expert helping businesses cut costs by 40%
          </p>

          {/* Social Proof */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-green-400">$9K+</div>
              <div className="text-sm text-gray-300">Earnings</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-blue-400">21</div>
              <div className="text-sm text-gray-300">Projects</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-yellow-400">5.0</div>
              <div className="text-sm text-gray-300">Rating</div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-400">650+</div>
              <div className="text-sm text-gray-300">Hours</div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="space-y-4">
            <p className="text-lg">
              Ready to cut your operational costs by 40%?
            </p>
            <div className="flex gap-4 justify-center">
              <button className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold">
                💰 Get Quote - Cut Costs 40%
              </button>
              <button className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold">
                🎮 Try Live AI Demo
              </button>
            </div>
          </div>
        </div>
      </main>
      {/* HireMeButton - Outside main content */}
      <HireMeButton />
    </>
  );
}
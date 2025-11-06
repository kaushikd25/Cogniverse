// pages/index.js
import Chat from "../components/Chat";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-6">
      <div className="flex flex-col items-center justify-center text-center max-w-4xl w-full bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-200 p-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 leading-tight">
          Cogniverse
        </h1>
        <div className="w-full max-w-3xl">
          <Chat />
        </div>
      </div>
    </main>
  );
}

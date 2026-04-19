import { useState } from "react";

function App() {
  const [color, setColor] = useState("olive");

  return (
    <div
      className="w-full h-screen duration-200"
      style={{ backgroundColor: color }}
    >
      {/* Button Panel */}
      <div className="fixed bottom-10 w-full flex justify-center">
        <div className="flex gap-4 px-6 py-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-lg">
          
          <button
            onClick={() => setColor("red")}
            className="px-4 py-2 rounded-full bg-red-500 text-white border border-red-700 hover:scale-105 transition"
          >
            Red
          </button>

          <button
            onClick={() => setColor("blue")}
            className="px-4 py-2 rounded-full bg-blue-500 text-white border border-blue-700 hover:scale-105 transition"
          >
            Blue
          </button>

          <button
            onClick={() => setColor("black")}
            className="px-4 py-2 rounded-full bg-black text-white border border-gray-600 hover:scale-105 transition"
          >
            Black
          </button>

          <button
            onClick={() => setColor("green")}
            className="px-4 py-2 rounded-full bg-green-500 text-white border border-green-700 hover:scale-105 transition"
          >
            Green
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
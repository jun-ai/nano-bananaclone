"use client"

export function BananaDecorations() {
  return (
    <>
      {/* Top left banana */}
      <div
        className="fixed top-20 left-4 text-5xl opacity-20 rotate-[-30deg] pointer-events-none z-0 animate-bounce"
        style={{ animationDuration: "3s" }}
      >
        🍌
      </div>

      {/* Top right banana */}
      <div
        className="fixed top-40 right-8 text-4xl opacity-15 rotate-[20deg] pointer-events-none z-0 animate-bounce"
        style={{ animationDuration: "4s", animationDelay: "0.5s" }}
      >
        🍌
      </div>

      {/* Middle left banana */}
      <div
        className="fixed top-[40%] left-2 text-3xl opacity-10 rotate-[45deg] pointer-events-none z-0 animate-bounce"
        style={{ animationDuration: "3.5s", animationDelay: "1s" }}
      >
        🍌
      </div>

      {/* Bottom right banana */}
      <div
        className="fixed bottom-40 right-4 text-4xl opacity-15 rotate-[-15deg] pointer-events-none z-0 animate-bounce"
        style={{ animationDuration: "4.5s", animationDelay: "0.8s" }}
      >
        🍌
      </div>

      {/* Bottom left banana */}
      <div
        className="fixed bottom-20 left-10 text-3xl opacity-10 rotate-[60deg] pointer-events-none z-0 animate-bounce"
        style={{ animationDuration: "3.8s", animationDelay: "1.2s" }}
      >
        🍌
      </div>
    </>
  )
}

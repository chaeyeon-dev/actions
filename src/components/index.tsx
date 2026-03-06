"use client";

export default function Home() {
  return (
    <main>
      <section className="h-dvh flex items-center justify-center bg-indigo-900 text-white">
        헤더
      </section>
      <section className="h-dvh relative overflow-hidden">
        {/* 배경 레이어 - 느리게 이동 */}
        <div
          className="absolute inset-0 bg-cover -z-1"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1764957079188-149010d00e30?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')",
          }}
        />

        {/* 텍스트 레이어 - 다른 속도로 이동 */}
        <h1 className="text-7xl text-center pt-96" style={{}}>
          패럴렉스 효과
        </h1>
      </section>
      <footer className="h-dvh flex items-center justify-center bg-indigo-900 text-white">
        푸터
      </footer>
    </main>
  );
}

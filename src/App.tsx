import './App.css'

function App() {
  return (
    <main className="relative min-h-screen w-full bg-[#222222] flex flex-col items-center justify-center overflow-hidden font-sans">
      
      {/* Contenedor del Logo Central */}
      <div className="flex-grow flex items-center justify-center p-4 z-10">
        {/* 
          INSTRUCCIÓN: 
          Reemplaza el archivo 'public/logo.svg' con tu SVG real.
          Asegúrate de que tu SVG tenga un color de relleno claro (fill="white" o similar) 
          para que contraste con el fondo oscuro.
        */}
        <img 
          src="logo.svg" 
          alt="HERCODE Logo" 
          className="w-50 md:w-60 lg:w-70 h-auto opacity-40"
        />
      </div>

      {/* Texto COMING SOON */}
      <div className="w-full select-none">
        <h1 className="text-[14vw] leading-[0.7] font-black text-[#8B2E1F] text-right tracking-tighter  whitespace-nowrap opacity-80 translate-y-[10%]">
          COMING SOON
        </h1>
      </div>
    </main>
  );
}

export default App

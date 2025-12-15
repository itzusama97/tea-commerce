import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export const AccessoriesPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Navbar />
      
      <div className="flex-1 flex items-center justify-center">
        <h1 className="text-8xl font-light text-center" style={{color: '#282828', fontFamily: 'Prosto One, cursive'}}>
          Coming Soon
        </h1>
      </div>

      <Footer />
    </div>
  );
};
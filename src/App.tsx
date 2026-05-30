import Header from "./Components/Header";
import Hero from "./Components/Hero";
import ServicesSection from "./Components/ServicesSection";

export const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <Header />
      <Hero />
      <ServicesSection />
      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <p className="text-center text-slate-500">
          More sections go here (#about, #contact, …).
        </p>
      </main>
    </div>
  );
};

export default App;

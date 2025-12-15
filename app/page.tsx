import Image from "next/image";
import Link from "next/link";
import { Menu, User, Bot, Send } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white overflow-x-hidden font-sans selection:bg-purple-500 selection:text-white">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-purple-900/20 to-transparent opacity-50" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-3xl opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('/grid.svg')] opacity-10" />
      </div>

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10">
             {/* Using app_icon.png as requested */}
            <Image
              src="/app_icon.png"
              alt="DEEPbot Logo"
              fill
              className="object-contain"
            />
          </div>
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold tracking-wider leading-none">
              DEEP<span className="font-light">bot</span>
            </h1>
            <span className="text-[10px] text-gray-400 tracking-widest uppercase">
              Developed by @deepankar
            </span>
          </div>
        </div>
        <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu className="w-8 h-8 text-white" />
        </button>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-10 pb-20 lg:pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Visuals (Chat & Image) */}
          <div className="relative h-[600px] w-full flex items-end justify-center lg:justify-start">
            
            {/* Abstract Background Lines (Simulated) */}
            <div className="absolute inset-0 z-0 opacity-30">
               <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                 <path d="M0 50 Q 25 30 50 50 T 100 50" fill="none" stroke="cyan" strokeWidth="0.5" />
                 <path d="M0 60 Q 25 40 50 60 T 100 60" fill="none" stroke="cyan" strokeWidth="0.5" />
                 <path d="M0 70 Q 25 50 50 70 T 100 70" fill="none" stroke="cyan" strokeWidth="0.5" />
                 <path d="M0 40 Q 25 20 50 40 T 100 40" fill="none" stroke="cyan" strokeWidth="0.5" />
               </svg>
            </div>

            {/* Hero Image */}
            <div className="relative z-10 w-[80%] max-w-[400px]">
              <Image
                src="/hero-img.png"
                alt="User using DEEPbot"
                width={500}
                height={600}
                className="object-contain drop-shadow-2xl"
                priority
              />
            </div>

            {/* Chat Bubbles (Floating) */}
            <div className="absolute inset-0 z-20 pointer-events-none">
              
              {/* User Message 1 */}
              <div className="absolute top-[10%] left-0 lg:-left-4 flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0 border border-white/20">
                  <User className="w-5 h-5 text-black" />
                </div>
                <div className="bg-[#007acc] text-white px-4 py-3 rounded-2xl rounded-tl-none shadow-lg max-w-[200px] lg:max-w-[250px] text-sm">
                  I have not received my order yet?
                </div>
              </div>

              {/* Bot Message 1 */}
              <div className="absolute top-[25%] right-0 lg:-right-8 flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
                <div className="bg-gray-200 text-black px-4 py-2 rounded-2xl rounded-tr-none shadow-lg text-sm font-medium">
                  Your tracking ID
                </div>
                <div className="w-8 h-8 rounded-full bg-transparent border border-cyan-500 flex items-center justify-center shrink-0">
                   <Bot className="w-5 h-5 text-cyan-400" />
                </div>
              </div>

              {/* User Message 2 */}
              <div className="absolute top-[40%] left-4 lg:-left-2 flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: '1.4s' }}>
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0 border border-white/20">
                  <User className="w-5 h-5 text-black" />
                </div>
                <div className="bg-[#007acc] text-white px-4 py-2 rounded-2xl rounded-tl-none shadow-lg text-sm">
                  SPK23456
                </div>
              </div>

               {/* Bot Message 2 */}
               <div className="absolute top-[55%] right-4 lg:-right-4 flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: '2.0s' }}>
                <div className="bg-gray-200 text-black px-4 py-3 rounded-2xl rounded-tr-none shadow-lg max-w-[200px] lg:max-w-[260px] text-sm">
                  Your order will be delivered tomorrow between 9-11 am
                </div>
                <div className="w-8 h-8 rounded-full bg-transparent border border-cyan-500 flex items-center justify-center shrink-0">
                   <Bot className="w-5 h-5 text-cyan-400" />
                </div>
              </div>

               {/* User Message 3 */}
               <div className="absolute top-[70%] left-2 lg:left-4 flex items-start gap-3 animate-fade-in-up" style={{ animationDelay: '2.6s' }}>
                <div className="w-8 h-8 rounded-full bg-yellow-100 flex items-center justify-center shrink-0 border border-white/20">
                  <User className="w-5 h-5 text-black" />
                </div>
                <div className="bg-[#007acc] text-white px-4 py-3 rounded-2xl rounded-tl-none shadow-lg max-w-[200px] lg:max-w-[250px] text-sm">
                  Perfect ...that's all I needed
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Content */}
          <div className="flex flex-col gap-8 text-center lg:text-left lg:pl-10">
            <div>
              <h2 className="text-4xl lg:text-6xl font-bold mb-4">
                Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">DEEPbot</span>
              </h2>
              <p className="text-xl text-gray-300 font-light">
                We are AI chatbot, your business development partners
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl font-bold text-gray-400">
                <span className="text-white">H</span>OW?
              </h3>
              <p className="text-gray-300 leading-relaxed text-lg">
                DEEPbot is a modern, intelligent chat application designed to provide your users with instant, automated assistance in a premium, easy-to-use interface. It acts as a 24/7 digital assistant that feels less like a robot and more like a helpful conversation partner.
              </p>
            </div>

            <div className="pt-4">
              <a 
                href="/DEEPbot.apk" 
                download="DEEPbot.apk"
                className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-xl font-bold py-4 px-12 rounded-2xl shadow-lg shadow-purple-900/50 transform transition hover:scale-105 active:scale-95"
              >
                Download
              </a>
              <p className="mt-4 text-sm text-gray-500">
                Available for Android devices
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section (Extra Content from User) */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-20 border-t border-white/10">
        <div className="grid md:grid-cols-2 gap-12">
            <div>
                <h3 className="text-2xl font-bold mb-6 text-purple-400">What Does It Do?</h3>
                <ul className="space-y-4">
                    <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">Instant Answers</strong>
                            <span className="text-gray-400">Users can type questions in natural language and receive immediate, intelligent responses.</span>
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">Smart Formatting</strong>
                            <span className="text-gray-400">DEEPbot can present information beautifully—using bold text for emphasis, bullet points for lists, and clear boxes.</span>
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">Visual Feedback</strong>
                            <span className="text-gray-400">The app feels alive. It shows a "thinking" animation so users know the bot is working on their request.</span>
                        </div>
                    </li>
                     <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-blue-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">Always On</strong>
                            <span className="text-gray-400">It provides a reliable "Online" status, ensuring users know the system is ready to help at any moment.</span>
                        </div>
                    </li>
                </ul>
            </div>

            <div>
                <h3 className="text-2xl font-bold mb-6 text-purple-400">Why It Stands Out</h3>
                <ul className="space-y-4">
                    <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-purple-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">Professional Design</strong>
                            <span className="text-gray-400">DEEPbot uses the latest "Material 3" design standards—meaning it looks clean, modern, and consistent.</span>
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-purple-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">Brand Consistency</strong>
                            <span className="text-gray-400">The app features your custom branding (Logo and Name) front and center.</span>
                        </div>
                    </li>
                    <li className="flex gap-3">
                        <div className="w-6 h-6 rounded-full bg-purple-500/20 flex items-center justify-center shrink-0 mt-1">
                            <div className="w-2 h-2 bg-purple-400 rounded-full" />
                        </div>
                        <div>
                            <strong className="text-white block">User-Friendly</strong>
                            <span className="text-gray-400">We designed it to be intuitive. A clear "Type a message..." box, a prominent Send button.</span>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="py-8 text-center text-gray-600 text-sm relative z-10">
        &copy; {new Date().getFullYear()} DEEPbot. All rights reserved.
      </footer>
    </main>
  );
}

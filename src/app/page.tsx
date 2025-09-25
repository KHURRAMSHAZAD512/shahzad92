export default function HomePage() {
  return (
    <div>
      {/* Navbar */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto flex items-center justify-between p-4">
          {/* Profile Photo */}
          <img
            src="/khurram.jpg" // 👉 apni tasveer ko "public/me.jpg" me rakhein
            alt="My Photo"
            className="w-20 h-20 rounded-full object-cover border-2 border-blue-600 shadow-lg"
          />

          {/* Big VIP Name */}
          <h1 className="text-3xl md:text-5xl font-extrabold text-blue-700 tracking-wide">
            ⭐ Khurram Shahzad ⭐
          </h1>
        </div>
      </header>

      {/* About Section */}
      <main className="container mx-auto p-8 text-center">
        <h2 className="text-2xl font-bold mb-6">About Me</h2>
        <p className="text-gray-700 leading-relaxed text-lg md:text-xl max-w-3xl mx-auto bg-gray-50 p-6 rounded-2xl shadow">
          Assalam-o-Alaikum! Mera naam <b>Khurram Shahzad</b> hai.  
          Main ek passionate learner hoon jo modern web development aur technology
          ke zariye naye naye ideas ko reality me badalne ka shauq rakhta hai.  
          Mere goals hain ke main apni mehnat aur skills ki wajah se ek aisi pehchan bnaun
          jo logon ke liye inspiration ho. Mujhe naye tools aur frameworks seekhna pasand hai,
          khaas taur pe <b>Next.js</b>, <b>TypeScript</b> aur <b>Tailwind CSS</b>.  
          Main teamwork me believe karta hoon aur hamesha naye opportunities ke liye open hoon.  
          Meri soch hai ke zindagi ek safar hai jahan har din ek naya chance milta hai apne
          aap ko improve karne ka aur apne sapnon ko pura karne ka. 🌟
        </p>
      </main>
    </div>
  );
}

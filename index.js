const express = require('express');
const axios = require('axios');
const app = express();

// ভিজিটর কাউন্টার (সার্ভারলেস হোস্টিংয়ে এটা সেশন ভিত্তিক থাকবে)
let visitorCount = 105620; 

app.get('/', async (req, res) => {
    visitorCount++;
    const search = req.query.search || '';
    const formattedCount = String(visitorCount).padStart(6, '0');
    
    let apiUrl = search 
        ? `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(search)}&limit=24`
        : `https://api.jikan.moe/v4/top/anime?filter=airing&limit=24`;

    let animeHtml = '';
    try {
        const response = await axios.get(apiUrl);
        const animeData = response.data.data;

        animeData.forEach(anime => {
            animeHtml += `
            <div class="anime-card overflow-hidden flex flex-col group">
                <div class="relative h-64 overflow-hidden rounded-t-2xl">
                    <img src="${anime.images.webp.large_image_url}" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700" loading="lazy">
                    <div class="absolute top-3 right-3 bg-blue-600/80 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-bold">⭐ ${anime.score || '0.0'}</div>
                </div>
                <div class="p-4 flex flex-col justify-between flex-grow">
                    <h3 class="text-sm font-bold truncate mb-4 text-gray-200">${anime.title}</h3>
                    <a href="${anime.url}" target="_blank" class="block w-full text-center text-[12px] bg-blue-600 hover:bg-white text-white hover:text-black py-3 rounded-xl font-black transition-all">
                        WATCH
                    </a>
                </div>
            </div>`;
        });
    } catch (error) {
        animeHtml = `<p class="col-span-full text-center text-red-500">উফ! ডাটা লোড করতে সমস্যা হচ্ছে। পেজটা রিফ্রেশ কর বন্ধু!</p>`;
    }

    // পুরো পেজের HTML স্ট্রাকচার
    const fullHtml = `
    <!DOCTYPE html>
    <html lang="bn">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Mirjapur Anime World - Black Herix</title>
        <script src="https://cdn.tailwindcss.com"></script>
        <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
        <style>
            @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700&family=Hind+Siliguri:wght@400;700&display=swap');
            body { background: #05070a; color: #e2e8f0; font-family: 'Hind Siliguri', sans-serif; overflow-x: hidden; }
            .anime-card { transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275); background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); border-radius: 20px; }
            .anime-card:hover { transform: translateY(-12px) scale(1.03); border-color: #3b82f6; box-shadow: 0 15px 40px rgba(0, 0, 0, 0.9), 0 0 20px rgba(59, 130, 246, 0.4); }
            .digital-counter { font-family: 'Orbitron', sans-serif; background: linear-gradient(145deg, #0f172a, #020617); border: 2px solid #1e293b; text-shadow: 0 0 10px #3b82f6; }
            .float-tg { position: fixed; bottom: 30px; right: 30px; z-index: 1000; animation: floating 3s ease-in-out infinite; }
            @keyframes floating { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-15px); } }
        </style>
    </head>
    <body>
        <a href="https://t.me/+iA3sqCtLYtU2ZGY1" target="_blank" class="float-tg bg-[#0088cc] hover:bg-blue-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 transition-all">
            <i class="fab fa-telegram-plane text-2xl"></i>
            <span class="font-black text-sm tracking-wide">JOIN CHANNEL</span>
        </a>

        <header class="p-6 border-b border-gray-900 bg-black/70 backdrop-blur-xl sticky top-0 z-50">
            <div class="container mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div class="text-center md:text-left">
                    <h1 class="text-4xl font-black text-white tracking-tighter uppercase">MIRJAPUR <span class="text-blue-600">ANIME WORLD</span></h1>
                    <p class="text-[10px] text-gray-500 font-bold uppercase tracking-[4px] mt-1">Powered by Mirjapur Cyber Venom</p>
                </div>

                <div class="flex flex-col items-center">
                    <span class="text-[9px] font-bold text-blue-500 uppercase tracking-widest">Live Total Hits</span>
                    <div class="digital-counter px-5 py-2 rounded-xl text-blue-400 text-2xl font-bold tracking-[0.2em]">${formattedCount}</div>
                </div>

                <form action="/" method="GET" class="w-full md:w-1/3 relative">
                    <input type="text" name="search" value="${search}" placeholder="Search Anime..." 
                           class="w-full p-4 bg-gray-900/50 border border-gray-800 rounded-2xl outline-none focus:ring-2 focus:ring-blue-600 transition-all text-white">
                    <button type="submit" class="absolute right-5 top-4 text-gray-500 hover:text-white transition-colors"><i class="fas fa-search"></i></button>
                </form>
            </div>
        </header>

        <main class="container mx-auto p-6 min-h-screen">
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 mt-10">
                ${animeHtml}
            </div>
        </main>

        <footer class="mt-20 py-16 bg-[#020408] border-t border-gray-900 text-center">
            <div class="container mx-auto px-6">
                <h3 class="text-3xl font-black text-white mb-6">BLACK HERIX</h3>
                <div class="flex flex-col items-center gap-4">
                    <p class="text-[11px] text-gray-600 uppercase tracking-[0.5em]">Designing & Developed By</p>
                    <span class="px-8 py-3 bg-blue-600/10 text-blue-500 rounded-2xl text-lg font-black border border-blue-600/20">BLACK HERIX</span>
                </div>
                <p class="mt-12 text-[10px] text-gray-800 uppercase tracking-widest">
                    © 2026 Mirjapur Anime World | Powered by Mirjapur Cyber Venom
                </p>
            </div>
        </footer>
    </body>
    </html>`;

    res.send(fullHtml);
});

// লোকাল হোস্টে টেস্ট করার জন্য (ভার্সেলে এটা লাগে না)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port \${PORT}`));

module.exports = app;

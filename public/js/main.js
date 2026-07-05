document.addEventListener('DOMContentLoaded', () => {
    fetch('/api/anime')
        .then(response => response.json())
        .then(data => {
            // Find the grid container (you'll need to add id="animeGrid" to the div in index.html)
            const grid = document.getElementById('animeGrid'); 
            
            if (!grid) return;
            
            grid.innerHTML = ''; // Clear demo cards

            if (data.length === 0) {
                grid.innerHTML = '<p class="text-gray-500 col-span-3">Tez orada yangi animelar qo\'shiladi...</p>';
                return;
            }

            data.forEach(anime => {
                const card = document.createElement('div');
                card.className = 'bg-[#12141c] rounded-xl overflow-hidden border border-gray-800 hover:border-purple-500/50 transition duration-300 group';
                card.innerHTML = `
                    <div class="relative aspect-[3/4] bg-gray-800">
                        <img src="${anime.poster}" alt="${anime.title}" class="w-full h-full object-cover">
                        <span class="absolute bottom-2 left-2 bg-black/70 text-[10px] font-bold px-2 py-0.5 rounded text-purple-400 border border-purple-500/30">RYUMEDIA dub</span>
                    </div>
                    <div class="p-4 space-y-3">
                        <h3 class="font-bold text-sm line-clamp-1 group-hover:text-purple-400 transition">${anime.title}</h3>
                        <div class="flex items-center justify-between text-xs text-gray-400">
                            <span>${anime.episodes} Qism</span>
                        </div>
                        <a href="anime.html?id=${anime.id}" class="block w-full text-center bg-gray-800 hover:bg-purple-600 py-2 rounded-lg text-xs font-bold transition">Tomosha Qilish</a>
                    </div>
                `;
                grid.appendChild(card);
            });
        })
        .catch(error => console.error('Error loading homepage anime:', error));
});
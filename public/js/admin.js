document.addEventListener('DOMContentLoaded', () => {
    fetchAnimeList();
});

function fetchAnimeList() {
    fetch('/api/anime')
        .then(response => response.json())
        .then(data => {
            const tbody = document.querySelector('tbody');
            tbody.innerHTML = ''; // Clear existing static rows

            if (data.length === 0) {
                tbody.innerHTML = '<tr><td colspan="4" class="p-4 text-center text-gray-500">Hozircha hech qanday anime yuklanmagan.</td></tr>';
                return;
            }

            data.forEach(anime => {
                const row = document.createElement('tr');
                row.className = 'hover:bg-gray-800/30 transition';
                row.innerHTML = `
                    <td class="p-4 font-semibold text-white">${anime.title}</td>
                    <td class="p-4">${anime.episodes} qism</td>
                    <td class="p-4 text-xs text-gray-400">
                        <div>📁 Rasm: <code class="text-purple-400">${anime.poster}</code></div>
                        <div class="mt-1">📁 Video: <code class="text-purple-400">${anime.video}</code></div>
                    </td>
                    <td class="p-4">
                        <div class="flex items-center justify-center space-x-3">
                            <a href="edit-anime.html?id=${anime.id}" class="bg-blue-600/20 text-blue-400 border border-blue-500/30 hover:bg-blue-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition">
                                Tahrirlash
                            </a>
                            <button onclick="deleteAnime(${anime.id}, '${anime.title}')" class="bg-red-600/20 text-red-400 border border-red-500/30 hover:bg-red-600 hover:text-white px-3 py-1.5 rounded-lg text-xs font-bold transition">
                                O'chirish
                            </button>
                        </div>
                    </td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(error => console.error('Error fetching anime:', error));
}

function deleteAnime(id, title) {
    if (confirm(`Haqiqatdan ham "${title}" loyihasini o'chirmoqchimisiz?`)) {
        fetch(`/api/admin/delete/${id}`, { method: 'POST' })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    alert("Muvaffaqiyatli o'chirildi!");
                    fetchAnimeList(); // Refresh the table
                }
            })
            .catch(error => console.error('Error deleting:', error));
    }
}

// ============================================
// CONFIGURACIÓN DE TU PERFIL
// ============================================
// Edita estos valores para personalizar tu perfil

const profileConfig = {
    // Información básica
    profile: {
        name: 'PR2',
        username: 'kzrhsiiiiii',
        pronouns: 'She/Her',
        memberSince: '16 oct 2024',
        profileImage: 'assets/profile.gif'
    },

    // Spotify Rich Presence
    // Cambia 'enabled' a true cuando estés escuchando música
    spotify: {
        enabled: false, // true = muestra que estás escuchando música
        username: 'tu_usuario_spotify',
        profileUrl: 'https://open.spotify.com/user/YOUR_USER_ID',
        
        // Información de la canción actual (actualiza manualmente o conecta con API)
        currentSong: 'Song Name',
        currentArtist: 'Artist Name',
        albumArt: 'assets/album-placeholder.jpg'
    },

    // Conexiones de redes sociales
    socialLinks: {
        tiktok: {
            username: '@tuusuario',
            profileUrl: 'https://www.tiktok.com/@tuusuario'
        },
        roblox: {
            username: 'Tu usuario de Roblox',
            profileUrl: 'https://www.roblox.com/users/YOUR_USER_ID/profile'
        },
        youtube: {
            username: 'Tu canal de YouTube',
            profileUrl: 'https://www.youtube.com/@tucanal'
        },
        discord: {
            username: 'kzrhsiii',
            serverId: 'https://discord.gg/furano' // O tu servidor personal
        }
    },

    // Badges (insignias)
    // Puedes agregar o quitar badges aquí
    badges: [
        { name: 'Verified', icon: 'assets/verified.gif' },
        { name: 'Staff Member', icon: 'assets/staff.gif' },
        { name: 'Owner', icon: 'assets/owner.gif' },
        { name: 'Developer', icon: 'assets/developer.png' },
        { name: 'Partner', icon: 'assets/partner.gif' }
    ],

    // Nota personal
    note: {
        text: 'Haz clic para agregar una nota'
    }
};

// ============================================
// FUNCIONES PARA ACTUALIZAR SPOTIFY
// ============================================

// Función para actualizar la información de Spotify manualmente
function updateSpotifyNowPlaying(songName, artistName, albumArtUrl) {
    profileConfig.spotify.enabled = true;
    profileConfig.spotify.currentSong = songName;
    profileConfig.spotify.currentArtist = artistName;
    profileConfig.spotify.albumArt = albumArtUrl;
    
    // Actualizar la UI
    if (typeof updateSpotifyUI === 'function') {
        updateSpotifyUI();
    }
}

// Función para detener la reproducción de Spotify
function stopSpotifyPlaying() {
    profileConfig.spotify.enabled = false;
    
    // Actualizar la UI
    if (typeof updateSpotifyUI === 'function') {
        updateSpotifyUI();
    }
}

// ============================================
// EJEMPLOS DE USO
// ============================================

// Para mostrar que estás escuchando música:
// updateSpotifyNowPlaying('Blinding Lights', 'The Weeknd', 'assets/album-art.jpg');

// Para dejar de mostrar que estás escuchando música:
// stopSpotifyPlaying();


async function getAlbums(searchQuery) {
    const apiURL = `https://musicbrainz.org/ws/2/release/?query=${encodeURIComponent(searchQuery)}&fmt=json&limit=10`;
    const response = await fetch(apiURL);

    if (!response.ok) {
        console.log("API request failed:", response.status);
        return;
    }

    const data = await response.json();

    console.log(data.releases);

    const formattedAlbums = [];

    for (const album of data.releases) {
        const formattedAlbum = {
            id: album.id,
            title:album.title,
            artist: album["artist-credit"][0].name,
            cover: `https://coverartarchive.org/release/${album.id}/front-250`
        };

        formattedAlbums.push(formattedAlbum);
    }

    return formattedAlbums;
    }

        async function getTracks(albumId) {
            const trackURL = `https://musicbrainz.org/ws/2/release/${albumId}?inc=recordings+artist-credits&fmt=json`;
        
            const response = await fetch(trackURL);
        
            if (!response.ok) {
                console.log("Track request failed:", response.status);
                return;
            }
        
            const data = await response.json();
        
            const songs = [];
        
            for (const disc of data.media) {
                for (const track of disc.tracks) {
                    songs.push(track.title);
                }
            }
        
            console.log(songs);
        
            return {
                title: data.title,
                artist: data["artist-credit"][0].name,
                cover: `https://coverartarchive.org/release/${albumId}/front-250`,
                songs: songs
            };
        }
    

    
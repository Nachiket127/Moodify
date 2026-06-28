import { getSongs } from "../service/song.api";
import { useContext } from "react";
import { SongContext } from "../song.context";

export const useSong = () => {
    const context = useContext(SongContext)

    const { loading, setLoading, song, setSong, songs, setSongs } = context

    async function handleGetSong({ mood }) {
        setLoading(true)
        const data = await getSongs({ mood })
        setSongs(data.songs || [])

        if (data.songs && data.songs.length > 0) {
            setSong(data.songs[0])
        }

        setLoading(false)
    }

    function selectSong(selected) {
        setSong(selected)
    }

    return ({ loading, song, songs, handleGetSong, selectSong })
}

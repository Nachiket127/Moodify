import React from 'react'
import FaceExpression from '../../Expression/components/FaceExpression'
import Player from '../components/Player'
import { useSong } from '../hooks/useSong'

const Home = () => {
    const { handleGetSong, songs, selectSong, song } = useSong()

    return (
        <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px', alignItems: 'start' }}>
            <div style={{ display: 'grid', gap: '24px' }}>
                <FaceExpression
                    onClick={(expression) => { handleGetSong({ mood: expression }) }}
                />

                {songs.length > 0 ? (
                    <section style={{ display: 'grid', gap: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h2 style={{ margin: 0, color: '#fff' }}>Mood Playlist</h2>
                        <span style={{ color: '#aaa' }}>{songs[0].mood}</span>
                    </div>
                    <div style={{ display: 'grid', gap: '12px' }}>
                        {songs.map((item) => (
                            <button
                                key={item._id || item.url}
                                onClick={() => selectSong(item)}
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '120px 1fr',
                                    alignItems: 'center',
                                    width: '100%',
                                    border: item.url === song.url ? '2px solid #4f46e5' : '1px solid #333',
                                    borderRadius: '16px',
                                    padding: '12px',
                                    background: '#000',
                                    color: '#fff',
                                    cursor: 'pointer',
                                    overflow: 'hidden',
                                    boxShadow: '0 10px 30px rgba(0,0,0,0.35)'
                                }}
                            >
                                <div style={{ width: '120px', height: '120px', borderRadius: '14px', overflow: 'hidden', background: '#111' }}>
                                    <img
                                        src={item.posterUrl}
                                        alt={item.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block' }}
                                    />
                                </div>
                                <div style={{ display: 'grid', gap: '8px' }}>
                                    <p style={{ margin: 0, fontWeight: 700, fontSize: '1rem', lineHeight: 1.2 }}>{item.title}</p>
                                    <p style={{ margin: 0, color: '#aaa', textTransform: 'capitalize' }}>{item.mood}</p>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>
            ) : (
                <p style={{ color: '#555' }}>Detect an expression to load a mood playlist.</p>
            )}
        </div>

        <div style={{ position: 'sticky', top: '24px', alignSelf: 'start' }}>
            <Player className="player--sidebar" />
        </div>
    </div>
    )
}

export default Home
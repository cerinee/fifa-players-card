import React from 'react';
import Player from './Player';
import players from './Players';
import 'bootstrap/dist/css/bootstrap.min.css';

const PlayersList = () => {
    const containerStyle = {
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: '#f0f2f5',
        minHeight: '100vh'
    };

    const headerStyle = {
        textAlign: 'center',
        width: '100%',
        marginBottom: '30px',
        padding: '20px',
        backgroundColor: '#0e1cbf',
        color: 'white',
        borderRadius: '10px',
        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
    };

    const titleStyle = {
        fontSize: '2.5rem',
        fontWeight: 'bold',
        marginBottom: '10px',
        color: '#ffd700'
    };

    const subtitleStyle = {
        fontSize: '1.2rem',
        opacity: '0.9'
    };

    return (
        <div style={containerStyle}>
            <div style={headerStyle}>
                <h1 style={titleStyle}>FIFA 24 Player Cards</h1>
                <p style={subtitleStyle}>
                    Explore the profiles of the world's top football players
                </p>
                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    marginTop: '15px'
                }}>
                    <span style={{
                        backgroundColor: '#ffd700',
                        color: '#1a237e',
                        padding: '5px 15px',
                        borderRadius: '20px',
                        fontWeight: 'bold',
                        fontSize: '0.9rem'
                    }}>
                        Total Players: {players.length}
                    </span>
                </div>
            </div>

            {players.map((player, index) => (
                <Player key={index} {...player} />
            ))}
        </div>
    );
};


export default PlayersList;
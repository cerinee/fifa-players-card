import React, { useState } from 'react';
import { Card } from 'react-bootstrap';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
    const [imgError, setImgError] = useState(false);

    // Inline styling
    const cardStyle = {
        width: '18rem',
        margin: '20px',
        boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
        transition: 'transform 0.3s ease-in-out',
        borderRadius: '15px',
        overflow: 'hidden'
    };

    const imageStyle = {
        height: '250px',
        objectFit: 'cover',
        backgroundColor: '#f8f9fa',
        padding: '10px'
    };

    const headerStyle = {
        backgroundColor: '#1a237e',
        color: 'white',
        padding: '15px 0',
        borderBottom: '3px solid #ffd700'
    };

    const flagStyle = {
        fontSize: '1.5rem',
        marginRight: '5px'
    };

    return (
        <Card
            style={cardStyle}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
            <div style={{
                height: '250px',
                backgroundColor: '#f8f9fa',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {imgError ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '20px'
                    }}>
                        <div style={{
                            fontSize: '3rem',
                            marginBottom: '10px'
                        }}>
                            ⚽
                        </div>
                        <div style={{
                            color: '#666',
                            fontSize: '1.2rem'
                        }}>
                            Player Image
                        </div>
                    </div>
                ) : (
                    <Card.Img
                        variant="top"
                        src={imageUrl}
                        alt={name}
                        style={imageStyle}
                        onError={() => setImgError(true)}
                        loading="lazy"
                    />
                )}
            </div>

            <div style={headerStyle}>
                <Card.Title
                    style={{
                        margin: '0',
                        padding: '0 15px',
                        fontSize: '1.4rem',
                        textAlign: 'center',
                        fontWeight: 'bold'
                    }}
                >
                    {name}
                </Card.Title>
            </div>

            <Card.Body>
                <Card.Text style={{ marginBottom: '15px' }}>
                    <strong>Team:</strong> {team}
                    <br />
                    <strong>Nationality:</strong>
                    <span style={flagStyle}>
                        {getFlagEmoji(nationality)}
                    </span>
                    {nationality}
                    <br />
                    <strong>Age:</strong> {age} years
                    <br />
                    <strong>Jersey Number:</strong> #{jerseyNumber}
                </Card.Text>

                <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center'
                }}>
                    <span style={{
                        backgroundColor: '#e8f5e9',
                        color: '#2e7d32',
                        padding: '8px 25px',
                        borderRadius: '20px',
                        fontWeight: 'bold',
                        fontSize: '1rem'
                    }}>
                        FIFA 24
                    </span>
                </div>
            </Card.Body>
        </Card>
    );
};
const getFlagEmoji = (country) => {
    const countryCode = {
        'Argentina': '🇦🇷',
        'Portugal': '🇵🇹',
        'France': '🇫🇷',
        'Norway': '🇳🇴',
        'Belgium': '🇧🇪',
        'Brazil': '🇧🇷',
        'Algeria': '🇩🇿'
    };
    return countryCode[country] || '🏴';
};

Player.defaultProps = {
    name: "Unknown Player",
    team: "Unknown Team",
    nationality: "Unknown",
    jerseyNumber: 0,
    age: 0,
    imageUrl: "https://cdn-icons-png.flaticon.com/512/183/183772.png"
};

export default Player;
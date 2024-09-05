import React from 'react';
import './Services.css';

const servicesData = [
    { id: 1, title: 'Room Service', description: '24/7 room service to cater to all your needs.' },
    { id: 2, title: 'Spa & Wellness', description: 'Relax and rejuvenate with our spa treatments.' },
    { id: 3, title: 'Fitness Center', description: 'State-of-the-art gym facilities available for all guests.' },
    { id: 4, title: 'Swimming Pool', description: 'Enjoy a swim in our luxurious pool.' },
    { id: 5, title: 'Restaurant & Bar', description: 'Dine at our gourmet restaurant and enjoy drinks at the bar.' },
    { id: 6, title: 'Concierge Service', description: 'Our concierge is here to help with any requests or bookings.' },
];

export default function Services(){
    return (
        <div className="services-container">
            <h2>Our Services</h2>
            <div className="services-list">
                {servicesData.map(service => (
                    <div key={service.id} className="service-item">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


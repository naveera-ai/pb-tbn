import React from 'react';
import Header from '../features/Header/default';
import MainContent from '../layouts/mainContent';
import Footer from '../features/Footer/default';
import { useContent } from 'fusion:content';

const MexicanSports = () => {
    const { content } = useContent({
        source: 'content-feed',
        query: { section: 'mexican-sports' },
    });

    return (
        <div>
            <Header />
            <MainContent>
                {content.map((story, index) => (
                    <div key={index}>
                        <h2>{story.title}</h2>
                        <p>{story.description}</p>
                    </div>
                ))}
            </MainContent>
            <Footer />
        </div>
    );
};

export default MexicanSports;

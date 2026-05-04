import React from 'react';
import Feed from '../components/Feed';

const Home = ({ user }) => {
    return (
        <div>
            <Feed user={user} />
        </div>
    );
};

export default Home;
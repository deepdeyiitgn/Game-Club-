import React from 'react';

const ComingSoon: React.FC<{ gameName: string }> = ({ gameName }) => (
    <div className="flex flex-col items-center justify-center w-full h-full text-center">
        <h1 className="text-4xl md:text-6xl font-bold text-cyan-400 mb-4">{gameName}</h1>
        <p className="text-xl md:text-2xl text-gray-400">is Coming Soon!</p>
        <p className="mt-4 text-gray-500">Stay tuned for updates.</p>
    </div>
);


const Racing: React.FC = () => {
    return <ComingSoon gameName="2D Racing" />;
};

export default Racing;

import React from 'react';
import './Card.css'; // external CSS

const Card = ({ data }) => {
  if (!data || data.length === 0) return null;

  return (
    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto p-6">
      {data.map((newsItem, index) => (
        <div
          key={index}
          className="card-container bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-300 flex flex-col"
        >
          <div className="card-image-wrapper">
            <img
              src={newsItem.urlToImage || "https://source.unsplash.com/400x200/?news"}
              alt={newsItem.title}
              className="card-image w-full h-48 object-cover"
            />
          </div>
          <div className="p-4 flex-1 flex flex-col justify-between card-content">
            <div>
              <h2 className="card-title font-bold text-lg mb-2">{newsItem.title}</h2>
              <p className="card-desc text-gray-700 text-sm line-clamp-3">{newsItem.description}</p>
            </div>
            <a
              href={newsItem.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-btn mt-4 inline-block text-center bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition duration-300"
            >
              Read More
            </a>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Card;

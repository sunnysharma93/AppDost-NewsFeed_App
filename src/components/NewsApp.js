import React, { useState } from 'react';
import Card from './Card';
import './NewsApp.css';

const NewsApp = () => {
  const [search, setSearch] = useState("india");
  const  [newsData, setNewsData] = useState(null);

  const API_KEY = "efdd654628ea4cbd9d4a701f1e7d46d0";

  const getData = async () => {
    if (!search) return;
    try {
      const response = await fetch(
        `https://newsapi.org/v2/everything?q=${search}&apiKey=${API_KEY}`
      );
      const data = await response.json();
      console.log(data);
      console.log(data.articles);
      setNewsData(data.articles);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Navbar */}
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center justify-between gap-4 md:gap-0">
          <h1 className="text-2xl font-bold text-blue-600 tracking-wide">
            AppDost <span className="text-gray-800">News-Feed</span>
          </h1>

          <ul className="hidden md:flex space-x-8 text-gray-700 font-medium">
            <li><a href="#" className="nav-link">All News</a></li>
            <li><a href="#" className="nav-link">Trending</a></li>
          </ul>

          <div className="flex items-center w-full md:w-auto space-x-2">
            <input
              type="text"
              placeholder="Search news..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 md:flex-auto border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={getData}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-200"
            >
              Search
            </button>
          </div>
        </div>
      </nav>

      {/* Hero / Headline */}
      <div className="text-center py-8">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
          Stay Updated with Trending News
        </h2>
        <p className="text-gray-600 text-lg">Search news on any topic you like</p>
      </div>

      {/* Category Buttons */}
      <div className="bg-white shadow-sm py-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-3">
          {['Sports', 'Politics', 'Entertainment', 'Health', 'Fitness', 'Technology', 'Business', 'World'].map((cat) => (
            <button
              key={cat}
              className="category-btn bg-gray-100 hover:bg-blue-600 hover:text-white text-gray-700 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200"
              onClick={() => setSearch(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
            <Card data={newsData} />
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 text-center py-6 mt-12">
        <p>
          © {new Date().getFullYear()} AppDost News-Feed. Built withby Sunny.
        </p>
      </footer>
    </div>
  );
};

export default NewsApp;

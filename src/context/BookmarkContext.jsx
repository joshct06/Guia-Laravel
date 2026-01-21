import React, { createContext, useState, useContext, useEffect } from 'react';

const BookmarkContext = createContext();

export const useBookmarks = () => useContext(BookmarkContext);

export const BookmarkProvider = ({ children }) => {
  const [bookmarks, setBookmarks] = useState({
    guides: [],
    recipes: [],
    projects: []
  });

  useEffect(() => {
    const saved = localStorage.getItem('laravel-bookmarks');
    if (saved) {
      setBookmarks(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('laravel-bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (type, id) => {
    setBookmarks(prev => {
      const currentItems = prev[type];
      const index = currentItems.indexOf(id);
      
      if (index > -1) {
        return {
          ...prev,
          [type]: currentItems.filter(item => item !== id)
        };
      } else {
        return {
          ...prev,
          [type]: [...currentItems, id]
        };
      }
    });
  };

  const isBookmarked = (type, id) => {
    return bookmarks[type].includes(id);
  };

  return (
    <BookmarkContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
};
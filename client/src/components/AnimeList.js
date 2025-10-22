import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AnimeItem from './AnimeItem';
import AnimeForm from './AnimeForm';

const AnimeList = () => {
  const [animes, setAnimes] = useState([]);

  const fetchAnimes = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/animes');
      setAnimes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchAnimes();
  }, []);

  return (
    <div>
      <h1>Anime Watchlist</h1>
      <AnimeForm fetchAnimes={fetchAnimes} />
      {animes.map((anime) => (
        <AnimeItem key={anime._id} anime={anime} fetchAnimes={fetchAnimes} />
      ))}
    </div>
  );
};

export default AnimeList;

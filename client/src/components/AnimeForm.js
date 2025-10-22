import React, { useState } from 'react';
import axios from 'axios';

const AnimeForm = ({ fetchAnimes }) => {
  const [title, setTitle] = useState('');
  const [episodes, setEpisodes] = useState('');
  const [status, setStatus] = useState('Plan to Watch');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/animes', {
        title,
        episodes: Number(episodes),
        status
      });
      setTitle('');
      setEpisodes('');
      setStatus('Plan to Watch');
      fetchAnimes(); // Refresh the list
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Anime Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Episodes"
        value={episodes}
        onChange={(e) => setEpisodes(e.target.value)}
        required
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Watching</option>
        <option>Completed</option>
        <option>Plan to Watch</option>
      </select>
      <button type="submit">Add Anime</button>
    </form>
  );
};

export default AnimeForm;

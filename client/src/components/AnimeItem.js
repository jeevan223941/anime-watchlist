import React from 'react';
import axios from 'axios';

const AnimeItem = ({ anime, fetchAnimes }) => {
  // Delete anime
  const handleDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/animes/${anime._id}`);
      fetchAnimes(); // Refresh the list
    } catch (err) {
      console.error('Error deleting anime:', err);
    }
  };

  // Update status
  const handleStatusChange = async (e) => {
    try {
      await axios.put(`http://localhost:5000/api/animes/${anime._id}`, {
        status: e.target.value,
      });
      fetchAnimes(); // Refresh the list
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  return (
    <div
      style={{
        border: '1px solid gray',
        margin: '5px',
        padding: '5px',
        borderRadius: '5px',
      }}
    >
      <h3>{anime.title}</h3>
      <p>Episodes: {anime.episodes}</p>
      <select value={anime.status} onChange={handleStatusChange}>
        <option>Watching</option>
        <option>Completed</option>
        <option>Plan to Watch</option>
      </select>
      <button
        onClick={handleDelete}
        style={{ marginLeft: '10px', backgroundColor: 'red', color: 'white' }}
      >
        Delete
      </button>
    </div>
  );
};

export default AnimeItem;

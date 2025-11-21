const axios = require('axios');

async function searchMovies(req, res) {
  try {
    const title = req.query.title;
    if (!title) {
      return res.status(400).json({ error: "Title query parameter is required" });
    }

    const response = await axios.get(`http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${title}`);
    res.json(response.data);
  } catch (error) {
    console.error('OMDb error:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Error fetching movies' });
  }
}

async function getMovieById(req, res) {
  try {
    const id = req.params.id;
    console.log("Movie ID requested:", id);   
    const response = await axios.get(`http://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${id}`);
    res.json(response.data);
  } catch (error) {
    console.error('OMDb error:', error.response ? error.response.data : error.message);
    res.status(500).json({ error: 'Error fetching movie details' });
  }
}

module.exports = { searchMovies, getMovieById };


const express = require('express');
const { searchMovies, getMovieById } = require('../controllers/movieController');

const movieRouter = express.Router();

movieRouter.get('/search', searchMovies);
movieRouter.get('/:id', getMovieById);

module.exports = movieRouter;

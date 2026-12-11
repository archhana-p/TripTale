const express = require('express');
const axios = require('axios');
const router = express.Router();

router.get('/:city', async (req, res) => {
  try {
    const { city } = req.params;
    const apiKey = process.env.WEATHER_API_KEY;

    // Fallback if user hasn't added API key yet
    if (!apiKey || apiKey === 'your_openweather_api_key_here') {
      return res.json({ temp: 24, description: 'clear sky (mock)', icon: '01d' });
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;
    const response = await axios.get(url);
    
    res.json({
      temp: Math.round(response.data.main.temp),
      description: response.data.weather[0].description,
      icon: response.data.weather[0].icon
    });
  } catch (error) {
    res.status(500).json({ message: "Could not fetch weather data" });
  }
});

module.exports = router;
const WeatherAdvisory = require("../models/WeatherAdvisory");

const getWeatherAdvice = async (req, res) => {
  try {
    const { location, temperature, humidity, rainfall } = req.body;

    if (
      !location ||
      temperature === undefined ||
      humidity === undefined ||
      rainfall === undefined
    ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const adviceList = [];

    // Check rainfall
    if (rainfall > 10) {
      adviceList.push(
        "Rain expected. Avoid irrigation and pesticide spraying."
      );
    }

    // Check humidity
    if (humidity > 80) {
      adviceList.push(
        "High humidity may increase fungal disease risk. Monitor crops closely."
      );
    }

    // Check temperature conditions
    if (temperature > 35) {
      adviceList.push(
        "High temperature stress likely. Consider mulching or evening irrigation."
      );
    } else if (temperature < 15) {
      adviceList.push("Low temperature may slow growth. Protect young plants.");
    }

    // Generate final advice
    const advice =
      adviceList.length > 0
        ? adviceList.join(" ")
        : "Weather conditions are normal. Maintain regular farming practices.";

    await WeatherAdvisory.create({
      userId: req.user?.id || null,
      location,
      temperature,
      humidity,
      rainfall,
      advice,
    });

    res.status(200).json({
      location,
      advice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getWeatherAdvice };

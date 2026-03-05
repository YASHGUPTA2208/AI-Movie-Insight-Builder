const MovieSchema = require("../Mongo/Film");

const uploadMovie = async (req, res) => {
  try {

    if (!req.files || !req.files.poster || !req.files.video) {
      return res.status(400).json({
        message: "Poster and video are required"
      });
    }

    const poster = req.files.poster[0].filename;
    const video = req.files.video[0].filename;

    const movie = new MovieSchema({
      user: req.user.id,
      title: req.body.title,
      description: req.body.description,
      director: req.body.director,
      actors: req.body.actors.split(",").map(a => a.trim()),
      poster,
      video
    });

    await movie.save();

    res.json({ message: "Movie uploaded successfully 🎬" });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = { uploadMovie };
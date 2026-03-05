import { useState } from "react";
import { UploadMovie } from "../Api";

const MovieUpload = () => {

  const [movie, setMovie] = useState({
    title: "",
    description: "",
    director: "",
    actors: "",
  });

  const [poster, setPoster] = useState(null);
  const [video, setVideo] = useState(null);

  const handleChange = (e) => {
    setMovie({
      ...movie,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("title", movie.title);
    data.append("description", movie.description);
    data.append("director", movie.director);
    data.append("actors", movie.actors);
    data.append("poster", poster);
    data.append("video", video);

    try {
      await UploadMovie(data);
      alert("🎬 Movie Uploaded Successfully");

      setMovie({
        title: "",
        description: "",
        director: "",
        actors: "",
      });

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white flex items-center justify-center p-6">

      <div className="w-full max-w-3xl bg-zinc-900 rounded-2xl shadow-xl p-10">

        <h2 className="text-3xl font-bold text-red-500 text-center mb-8">
          Upload New Movie 🎬
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Title */}
          <div>
            <label className="text-sm text-gray-400">Movie Title</label>
            <input
              type="text"
              name="title"
              value={movie.title}
              onChange={handleChange}
              placeholder="Enter movie title"
              className="w-full mt-1 p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Description */}
          <div>
            <label className="text-sm text-gray-400">Description</label>
            <textarea
              name="description"
              value={movie.description}
              onChange={handleChange}
              placeholder="Movie description"
              rows="3"
              className="w-full mt-1 p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Director */}
          <div>
            <label className="text-sm text-gray-400">Director</label>
            <input
              type="text"
              name="director"
              value={movie.director}
              onChange={handleChange}
              placeholder="Director name"
              className="w-full mt-1 p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Actors */}
          <div>
            <label className="text-sm text-gray-400">
              Actors (comma separated)
            </label>
            <input
              type="text"
              name="actors"
              value={movie.actors}
              onChange={handleChange}
              placeholder="Actor1, Actor2, Actor3"
              className="w-full mt-1 p-3 rounded-lg bg-zinc-800 border border-zinc-700 focus:outline-none focus:border-red-500"
            />
          </div>

          {/* Poster Upload */}
          <div>
            <label className="text-sm text-gray-400">Poster Image</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPoster(e.target.files[0])}
              className="w-full mt-1 text-sm text-gray-400"
            />
          </div>

          {/* Video Upload */}
          <div>
            <label className="text-sm text-gray-400">Movie Video</label>
            <input
              type="file"
              accept="video/*"
              onChange={(e) => setVideo(e.target.files[0])}
              className="w-full mt-1 text-sm text-gray-400"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 transition py-3 rounded-lg font-semibold text-lg"
          >
            Upload Movie
          </button>

        </form>
      </div>
    </div>
  );
};

export default MovieUpload;
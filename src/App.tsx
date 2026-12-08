import "./App.css";
import { useEffect, useState } from "react";
import CountryThursday from "./assets/country_thursday.png";
import { getNumberOfDaysToThursday, getWeekNumber } from "./helpers";
import { SpotifyPlaylist } from "./SpotifyPlaylist";
import { SpotifyTrack } from "./SpotifyTrack";
function App() {
  const [review, setReview] = useState({
    trackId: "",
    playlistId: "",
    review1: "",
    review2: "",
    review3: "",
    review4: "",
    review5: "",
  });
  const [today] = useState(() => new Date());
  const weekNumber = getWeekNumber(today);
  const numberOfDaysToThursday = getNumberOfDaysToThursday(today);
  const isThursday = today.getDay() === 4;

  // load the review json for the current week
  useEffect(() => {
    fetch(`./data/${weekNumber}.json`)
      .then((response) => response.json())
      .then(setReview);
  }, [weekNumber]);

  return isThursday ? (
    <div className="container">
      <img className="logo" src={CountryThursday} />
      <div className="content">
        {review.trackId && <SpotifyTrack trackId={review.trackId} />}
        <h2>Review</h2>
        <p>{review.review1}</p>
        <p>{review.review2}</p>
        <p>{review.review3}</p>
        <p>{review.review4}</p>
        {review.review5.length > 0 && <p>{review.review5}</p>}
        <h2>Playlist of the week</h2>
        <p>
          Based on this week's review, we have populated a playlist for you.
        </p>
        <p>Enjoy!</p>
        {review.playlistId && (
          <SpotifyPlaylist playListId={review.playlistId} darkTheme compact />
        )}
      </div>
    </div>
  ) : (
    <div className="container">
      <h1>Not Thursday</h1>
      <p>
        ... but don't worry it's only {numberOfDaysToThursday}{" "}
        {numberOfDaysToThursday === 1 ? "day" : "days"} to Thursday!
      </p>
      <p>Come back then and enjoy!</p>
    </div>
  );
}

export default App;

import {
  useEffect,
  useState
} from "react";

import api from "../api/api";

function Leaderboard() {

  const [scores, setScores] =
    useState([]);

  useEffect(() => {

    const getScores =
      async () => {

        const response =
          await api.get(
            "/scores"
          );

        setScores(
          response.data
        );
      };

    getScores();

  }, []);

  return (

    <div>

      <h2>
        Leaderboard
      </h2>

      <table>

        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Time</th>
          </tr>
        </thead>

        <tbody>

          {scores.map(
            (score, index) => (

              <tr
                key={score.id}
              >
                <td>
                  {index + 1}
                </td>

                <td>
                  {score.playerName}
                </td>

                <td>
                  {score.time}s
                </td>

              </tr>

            )
          )}

        </tbody>

      </table>

    </div>

  );
}

export default Leaderboard;
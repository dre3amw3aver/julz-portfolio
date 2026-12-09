import { useState, useEffect } from "react";

export default function GithubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(
          "https://api.github.com/users/dre3amw3aver/repos?sort=updated&per_page=6"
        );
        if (!response.ok) {
          throw new Error(`GitHub API error: ${response.status}`);
        }
        const data = await response.json();
        setRepos(data);
      } catch (err) {
        setError(err.message || "Unable to load GitHub repositories.");
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);
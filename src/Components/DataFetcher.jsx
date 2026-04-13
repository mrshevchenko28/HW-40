import React, { useState, useEffect } from "react";

function DataFetcher() {
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=3"); //another link to check error https://jsonplaceholder.typicode.com/non-existent-page-123
        if (!response.ok) {
          throw new Error("Loading Error...");
        }
        const result = await response.json();
        setData(result);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  if (isLoading) return <div className="container">
                            <p>Loading...</p>
                        </div>;
  if (error) return <div className="container">
                        <p style={{ color: "red" }}>Error: {error}</p>
                    </div>;

  return (
    <div className="container">
      <h1 className="title">Server Data</h1>
      <ul>
        {data.map((post) => (
          <li key={post.id}>
            <em>{post.title}</em>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default DataFetcher;
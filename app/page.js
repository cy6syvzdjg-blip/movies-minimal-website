"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import movieData from "../movies.json";

const movies = movieData.movies;

function slugFor(movie) {
  return String(movies.findIndex((item) => item.title === movie.title));
}

function matchesMovie(movie, query) {
  const keyword = query.trim().toLowerCase();

  if (!keyword) {
    return true;
  }

  const fields = [
    movie.title,
    movie.director?.name,
    movie.director?.region,
    movie.summary,
    movie.year?.toString(),
    ...(movie.genre || []),
    ...(movie.region || []),
  ];

  return fields.some((field) => String(field || "").toLowerCase().includes(keyword));
}

export default function HomePage() {
  const [query, setQuery] = useState("");
  const filteredMovies = useMemo(() => movies.filter((movie) => matchesMovie(movie, query)), [query]);
  const highlights = movies.slice(0, 4);

  return (
    <main className="page">
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">Minimal Movie Library</p>
          <h1>清影片单</h1>
          <p className="lead">
            一个清爽简约的经典电影浏览网站，支持按片名、导演、类型、年份和剧情关键词快速检索。
          </p>
        </div>
        <div className="stats">
          <div>
            <strong>{movies.length}</strong>
            <span>部电影</span>
          </div>
          <div>
            <strong>{Math.max(...movies.map((movie) => movie.rating))}</strong>
            <span>最高评分</span>
          </div>
        </div>
      </section>

      <section className="quick-list" aria-label="精选电影">
        {highlights.map((movie) => (
          <Link className="quick-item" href={`/movies/${slugFor(movie)}`} key={movie.title}>
            <span>{movie.title}</span>
            <strong>{movie.rating}</strong>
          </Link>
        ))}
      </section>

      <section className="search-panel" aria-label="电影搜索">
        <label htmlFor="movie-search">搜索</label>
        <input
          id="movie-search"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="输入片名、导演、类型、年份或剧情关键词"
        />
        <span>{filteredMovies.length} / {movies.length}</span>
      </section>

      <section className="movie-grid" aria-label="电影列表">
        {filteredMovies.map((movie) => (
          <Link className="movie-card" href={`/movies/${slugFor(movie)}`} key={movie.title}>
            <div className="mark" aria-hidden="true">{movie.title.slice(0, 1)}</div>
            <div className="movie-body">
              <div className="movie-title">
                <h2>{movie.title}</h2>
                <strong>{movie.rating}</strong>
              </div>
              <p>{movie.year} · {movie.director.name}</p>
              <div className="tags">
                {movie.genre.slice(0, 3).map((genre) => (
                  <span key={genre}>{genre}</span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </section>

      {filteredMovies.length === 0 && (
        <p className="empty">没有找到匹配电影，试试更短的关键词。</p>
      )}
    </main>
  );
}

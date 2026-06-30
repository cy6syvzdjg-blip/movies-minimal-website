import Link from "next/link";
import { notFound } from "next/navigation";
import movieData from "../../../movies.json";

const movies = movieData.movies;

export function generateStaticParams() {
  return movies.map((_, index) => ({
    slug: String(index),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const movie = movies[Number(slug)];

  if (!movie) {
    return {
      title: "电影未找到",
    };
  }

  return {
    title: `${movie.title} - 清影片单`,
    description: movie.summary,
  };
}

export default async function MovieDetailPage({ params }) {
  const { slug } = await params;
  const movie = movies[Number(slug)];

  if (!movie) {
    notFound();
  }

  return (
    <main className="detail-page">
      <Link className="back-link" href="/">返回首页</Link>
      <article className="detail-card">
        <aside className="detail-mark" aria-hidden="true">{movie.title.slice(0, 1)}</aside>
        <section className="detail-content">
          <p className="eyebrow">{movie.region.join(" / ")} · {movie.year}</p>
          <div className="detail-title">
            <h1>{movie.title}</h1>
            <strong>{movie.rating}</strong>
          </div>
          <dl className="facts">
            <div>
              <dt>导演</dt>
              <dd>{movie.director.name}（{movie.director.region}）</dd>
            </div>
            <div>
              <dt>上映年份</dt>
              <dd>{movie.year}</dd>
            </div>
            <div>
              <dt>类型</dt>
              <dd>{movie.genre.join("、")}</dd>
            </div>
            <div>
              <dt>片长</dt>
              <dd>{movie.duration} 分钟</dd>
            </div>
            <div>
              <dt>制片地区</dt>
              <dd>{movie.region.join("、")}</dd>
            </div>
          </dl>
          <section className="summary">
            <h2>剧情简介</h2>
            <p>{movie.summary}</p>
          </section>
        </section>
      </article>
    </main>
  );
}

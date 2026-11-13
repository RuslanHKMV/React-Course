function MovieCard({ title, year, rating, available, popular,genre }) 
{
  return (
    <article className="movie-card">
      <h2>{title}</h2>
      <p>שנת יציאה: {year}</p>
      <p>דירוג: {rating}</p>
      {available &&<p>זמין לצפייה</p>}
      {popular &&<p>בחירת הצוות</p>}
      <p>{genre} :ז׳אנר </p>
    </article>
  );
}

export default MovieCard;
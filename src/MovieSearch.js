
import Search from "./Search";

export default function MovieSearch() {
  const movies = [
    "Star Wars",
    "Matrix",
    "Star Trek",
    "Dune",
    "Inception",
    "Avatar",
    "Interstellar",
    "The Lord of the Rings",
    "The Dark Knight",
    "Back to the Future"
  ];

  return (
    <div>
      <h2> Film kereső</h2>
      <p>Írj be egy szót, és megjelennek azok a filmek, amelyek tartalmazzák!</p>
      <Search items={movies} />
    </div>
  );
}

import { useGlobalContext } from "./context";
import { useSearchPhotos } from "./queryHooks";

function Gallery({ searchValue }) {
  const { data: photos, isLoading, error } = useSearchPhotos(searchValue);

  if (isLoading) {
    return <div className="loading" style={{ margin: "3rem auto" }}></div>;
  }

  if (error) {
    return <h2>Something went wrong</h2>;
  }

  if (photos.total == 0) {
    return <h2>No results found</h2>;
  }

  return (
    <section className="image-container">
      {photos?.results?.map(({ id, urls, alt_description }) => (
        <img
          key={id}
          src={urls?.regular}
          alt={alt_description}
          className="img"
        />
      ))}
    </section>
  );
}
export default Gallery;

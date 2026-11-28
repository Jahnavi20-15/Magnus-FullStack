
function ImagesFeature() {
  const images = [
    {
      title: "Nature",
      description: "Beautiful nature and landscapes",
      url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=600"
    },
    {
      title: "Technology",
      description: "Modern technology and innovation",
      url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600"
    },
    {
      title: "Education",
      description: "Learning and knowledge",
      url: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600"
    },
    {
      title: "Travel",
      description: "Explore beautiful destinations",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600"
    }
  ];

  return (
    <div className="images-page">
      <h1>Images</h1>

      <div className="images-container">
        {images.map((image, index) => (
          <div className="image-card" key={index}>
            <img
              src={image.url}
              alt={image.title}
            />

            <div className="image-info">
              <h3>{image.title}</h3>
              <p>{image.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ImagesFeature;

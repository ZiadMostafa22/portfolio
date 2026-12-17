const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

const brands = [
  { name: 'Wahet Atta Allah', image: asset('images/brands/wahet attalah.jpg') },
  { name: 'Clash Burger', image: asset('images/brands/clashburger.jpg') },
  { name: 'Dragon Burger', image: asset('images/brands/dragon.jpg') },
  { name: 'El-Wensh', image: asset('images/brands/wensh.jpg') },
  { name: 'Pizza Over', image: asset('images/brands/pizza over.jpeg') },
  { name: 'Eskimo', image: asset('images/brands/eskimo.jpeg') },
  { name: 'Broastaky', image: asset('images/brands/broastaky.jpeg') },
  { name: 'Doc Amira Hassan Clinic', image: asset('images/brands/doc amira hassan.jpg') },
  { name: 'Nur Cafe', image: asset('images/brands/nur.jpg') },
  { name: 'Kebda 2 Go', image: asset('images/brands/kebda 2 go.jpeg') },
  { name: 'Cheese Attack', image: asset('images/brands/cheese attack.jpg') },
  { name: 'Momo', image: asset('images/brands/momo.jpg') },
  { name: 'Pochinki', image: asset('images/brands/pochinki.jpg') },
  { name: 'Armada', image: asset('images/brands/armada.jpg') },
  { name: 'Marbello', image: asset('images/brands/marbello.jpg') },
  { name: 'Mkrkb', image: asset('images/thumbs/mkrkb thumb .jpeg') },
];

export default function BrandsGallery() {
  return (
    <section id="brands" className="section brands-gallery-section">
      <div className="container">
        <span className="tag-pill">✦ Brands &amp; Restaurants</span>
        <h2 className="section-title">
          Pages &amp; <span className="italic-accent">brands</span> I&apos;ve worked with
        </h2>
        <p className="section-sub">
          A visual gallery of restaurants, cafés, and local pages I&apos;ve managed and grown.
        </p>

        <div className="brands-gallery-grid">
          {brands.map((brand) => (
            <div className="brand-gallery-card" key={brand.name}>
              <div className="brand-gallery-img">
                <img src={brand.image} alt={brand.name} loading="lazy" />
              </div>
              <div className="brand-gallery-name">{brand.name}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useState, useEffect } from "react";

function HidraulikeGora() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [email, setEmail] = useState('');
    const [activeTab, setActiveTab] = useState(0)

    const slides = [
        {
            id: 1,
            title: "HIDRAULIK TIRANË - Ekspertë Profesionalë",
            description: "Shërbime hidraulike me cilësi të lartë dhe besueshmëri absolute. Ekipi ynë profesional është gati t'ju ofrojë zgjidhjet më të mira për çdo nevojë hidraulike.",
            image: "images/ermali_small.jpg"
        },
        {
            id: 2,
            title: "Instalime të Reja dhe Mirëmbajtje",
            description: "Specializuar në instalime moderne dhe mirëmbajtje të sistemeve hidraulike.",
            image: "images/hidrauliktirane.jpg"
        },
        {
            id: 3,
            title: "Zgjidhje Inovative për Ujin",
            description: "Sisteme efikase për shpërndarjen dhe menaxhimin e ujit në pronën tuaj.",
            image: "images/downloadd.jpg"
        }
    ];

    const services = [
        {
            name: "Instalime të reja hidraulike",
            description: "Instalime profesionale për shtëpi dhe biznese me garanci të plotë",
            image: "images/download (1).jpg"
        },
        {
            name: "Riparime dhe mirëmbajtje",
            description: "Shërbim i shpejtë dhe i besueshëm për çdo problem hidraulik",
            image: "images/download4.jpg"
        },
        {
            name: "Ndërrimi i tubacioneve",
            description: "Zëvendësim profesional i tubacioneve të vjetra me materiale moderne",
            image: "images/download.jpg"
        },
        {
            name: "Instalime sanitare",
            description: "Instalim dhe riparim i pajisjeve sanitare dhe banjave",
            image: "images/downloa.jpg"
        },
        {
            name: "Sisteme ngrohje",
            description: "Instalim dhe mirëmbajtje e sistemeve të ngrohjes qendrore",
            image: "images/97327-23280110_medium_hidraulik-montime-astir-tirane-1.jpg"
        },
        {
            name: "Riparime urgjente 24/7",
            description: "Shërbim urgjent 24 orë për probleme hidraulike kritike",
            image: "images/download1.jpg"
        }
    ];

    const blogPosts = [
        {
            id: 1,
            title: "Zgjidhjet tona hidraulike për komfortin tuaj",
            excerpt: "Mësoni për zgjidhjet më të reja hidraulike që mund të përmirësojnë komfortin në shtëpinë tuaj.",
            date: "21 Prill, 2024",
            image: "images/download.jpg"
        },
        {
            id: 2,
            title: "Nga pajisjet tek aksesorët: udhëzuesi për ju",
            excerpt: "Një udhëzues i plotë për të zgjedhur pajisjet dhe aksesorët e duhur hidraulikë.",
            date: "18 Prill, 2024",
            image: "images/downloadd.jpg"
        },
        {
            id: 3,
            title: "Hidraulikë eksperte: cilësi dhe besueshmëri",
            excerpt: "Pse të zgjidhni shërbimet tona profesionale për projektet tuaja hidraulike.",
            date: "15 Prill, 2024",
            image: "images/download4.jpg"
        }
    ];



    const brands = [
        "https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=150&h=80&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=80&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=150&h=80&fit=crop&crop=center",
        "https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=150&h=80&fit=crop&crop=center"
    ];

    // Auto-slide functionality
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [slides.length]);

    const addToCart = (product) => {
        // Assuming cart state is defined, if not, it should be added.
        // setCart([...cart, product]);
        alert(`${product.name} u shtua në shportë!`);
    };

    const handleNewsletterSubmit = (e) => {
        e.preventDefault();
        if (email) {
            alert('Faleminderit për regjistrimin në newsletter!');
            setEmail('');
        }
    };

    return (
        <div>
            <header>
                <div className="container">
                    <div className="header-content">
                        <div className="logo-section">
                            <div className="logo hp-logo">
                                <span>PH</span>
                            </div>
                            <div className="header-text">
                                <h1>Punime Hidraulike- Ermali</h1>
                                <p>Shërbime Profesionale Hidraulike</p>
                            </div>
                        </div>
                        <div className="header-contact">
                            <span>Kontakt :📞 +355 68 31 11 613</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* Hero Slider */}
            <section className="hero-slider">
                {slides.map((slide, index) => (
                    <div
                        key={slide.id}
                        className={`slide ${index === currentSlide ? 'active' : ''}`}
                    >
                        {/* New structure: image div on the left */}
                        <div className="slide-image">
                            <img src={slide.image} alt={slide.title} />
                        </div>
                        {/* Existing slide-content on the right */}
                        <div className="slide-content">
                            <h2>{slide.title}</h2>
                            <p>{slide.description}</p>
                            <a href="#services" className="cta-button">Mëso Më Shumë</a>
                        </div>
                    </div>
                ))}
            </section>

            {/* Features Section - Added content as per the image */}
            <section className="features">
                <div className="features-header">
                    <h2>Çfarë ofrojmë</h2>
                    <p>Zgjidhje të shpejta dhe profesionale për çdo problem hidraulik.</p>
                </div>

                <div className="features-row">
                    <div className="feature-box">
                        <h4>Shërbim profesional</h4>
                        <p>Ofrojmë shërbime hidraulike profesionale me cilësi të lartë dhe garanci të plotë.</p>
                    </div>
                    <div className="feature-box">
                        <h4>Riparime urgjente</h4>
                        <p>Shërbim 24/7 për riparime urgjente hidraulike në të gjithë Shqipërinë.</p>
                    </div>
                    <div className="feature-box">
                        <h4>Mbështetje klientësh</h4>
                        <p>Ekipi ynë është gati t'ju ndihmojë 24/7 për çdo pyetje apo problem hidraulik.</p>
                    </div>
                </div>
            </section>


            <main className="main-content">
                <div className="container">
                    {/* Services Section */}
                    <section className="section" id="services" >
                        <h2>Shërbimet Tona Hidraulike</h2>
                        <div className="services">
                            {services.map((service, index) => (
                                <div key={index} className="service-item" onClick={() => setActiveTab(index)}>
                                    {/* Reverted to direct img tag */}
                                    <img src={service.image} alt={service.name} />
                                    <h3>0{index + 1}. {service.name}</h3>
                                    <p>{service.description}</p>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
            <div>{services[activeTab].name}</div> : null


            {/* Contact Section */}
            <section className="section">
                <div className="container" onClick={() => setActiveTab(2)}>
                    <h2>Kontaktet</h2>
                    <div className="contact-info">
                        <div className="contact-item">
                            <h3>📞 Telefon</h3>
                            <p>+355 68 31 11 613</p>
                            <h3>📧 Email</h3>
                            <p>ermalpashollari16@gmail.com</p>
                        </div>
                        <div className="contact-item">
                            <h3>📍 Adresa</h3>
                            {/* Made address clickable */}
                            <p>
                                <a
                                    href="https://www.google.com/maps/search/?api=1&query=Rruga+Don+Bosko,+Tirana,+Albania"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    Rruga Don Bosko
                                </a>
                            </p>
                            <p>Tirane</p>
                        </div>
                        <div className="contact-item">
                            <h3>🕒 Orari i Punës</h3>
                            <p>Hënë - Premte: 08:00 - 18:00</p>
                            <p>Shtunë: 08:00 - 14:00</p>
                            <p>E Diel: Mbyllur</p>
                        </div>
                    </div>
                    {/* Google Map Embed */}
                    <div className="map-container">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.176461942183!2d19.789178276161944!3d41.332306771302825!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x135031b262d08f7d%3A0xc0f1710b7b1b3b2c!2sRruga%20Don%20Bosko%2C%20Tiran%C3%AB!5e0!3m2!1sen!2sal!4v1700000000000!5m2!1sen!2sal"
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        ></iframe>
                    </div>
                </div>
            </section>

            <footer>
                <div className="container">
                    <p>&copy; 2025 Hidraulike Tirane. Të gjitha të drejtat e rezervuara.</p>
                    <p>Cilësi Premium - Shërbime hidraulike dhe mjete me cilësi</p>
                </div>
            </footer>
        </div>
    );
}
export default HidraulikeGora
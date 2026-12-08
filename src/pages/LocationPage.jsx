
import { useState, useEffect } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import Icon from '../components/Icon';
import MobileAppSchema from '../components/MobileAppSchema';
import { BASE_URL, getLocationById } from '../config/api';
import './LocationPage.css';

function LocationPage({ type: propType, slugOverride }) {
  const { slug: urlSlug } = useParams();
  const routerLocation = useLocation();

  const slug = slugOverride || urlSlug;
  const stateLocationId = routerLocation.state?.locationId;

  // Determine location type
  const type = propType;

  const [homeData, setHomeData] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch all location page data using only one API
  useEffect(() => {
    let isMounted = true;

    const fetchLocationDetails = async () => {
      try {
        setLoading(true);

        // Call only one API
        const response = await getLocationById(
          stateLocationId || slug
        );

        if (!isMounted) return;

        if (response?.success) {

          // Assign district details
          setLocation(response.districts || null);

          // Assign homepage and contact details
          setHomeData({
            homepage: response.homepage || null,
            contactus: response.contactus || null,
          });

        } else {
          setLocation(null);
          setHomeData(null);
        }

      } catch (error) {
        console.error('Error fetching location details:', error);

        if (isMounted) {
          setLocation(null);
          setHomeData(null);
        }

      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchLocationDetails();

    return () => {
      isMounted = false;
    };

  }, [type, slug, stateLocationId]);

  // Update SEO Meta Details
  useEffect(() => {
    if (location) {
      document.title = location.metaTitle || location.name || '';

      const metaDesc = document.querySelector(
        'meta[name="description"]'
      );

      if (metaDesc) {
        metaDesc.setAttribute(
          'content',
          location.metaDescription || location.name || ''
        );
      }

      const metaKeywords = document.querySelector(
        'meta[name="keywords"]'
      );

      if (metaKeywords) {
        metaKeywords.setAttribute(
          'content',
          location.metaKeyWords || location.name || ''
        );
      }
    }
  }, [location]);

  // Initialize Swiper sliders
  useEffect(() => {
    if (homeData?.homepage) {
      const timer = setTimeout(() => {
        const heroSwiperConfig = {
          slidesPerView: 1,
          loop: true,
          autoplay: {
            delay: 2000,
            disableOnInteraction: false,
          },
          lazy: true,
        };

        if (document.querySelector('#heroUserSlider')) {
          new window.Swiper(
            '#heroUserSlider',
            heroSwiperConfig
          );
        }

        if (document.querySelector('#heroDriverSlider')) {
          new window.Swiper(
            '#heroDriverSlider',
            heroSwiperConfig
          );
        }

      }, 300);

      return () => clearTimeout(timer);
    }
  }, [homeData]);

  // Loading
  if (loading) {
    return (
      <div
        className="d-flex justify-content-center align-items-center"
        style={{ minHeight: '300px' }}
      >
        <div
          className="spinner-border text-primary"
          role="status"
        />
      </div>
    );
  }

  // Location not found
  // if (!location) {
  //   return (
  //     <div className="container text-center mt-5">
  //       <h2>Location not found</h2>

  //       <Link
  //         to="/"
  //         className="btn theme-btn mt-3"
  //       >
  //         Back to Home
  //       </Link>
  //     </div>
  //   );
  // }

  const { homepage, contactus } = homeData || {};
  const imageBaseUrl = BASE_URL;

  return (
    <div className="location-page">

      <MobileAppSchema />

      {/* Hero Section */}
      <section className="home-wrapper" id="home">
        <div className="container">
          <div className="row align-items-center">

            {/* Left Content */}
            <div className="col-xl-6 col-lg-6">
              <div
                className="home-content"
                data-aos="fade-right"
              >
                <div>

                  <h5 className="mb-3">
                    {homepage?.mainName}
                  </h5>

                  <h1 className="fw-bold mb-3 display-5">
                    <span>
                      {homepage?.heroSubTitle}
                    </span>
                    {homepage?.subTitle}
                  </h1>

                  {homepage?.mainDecription && (
                    <div
                      className="text-muted mb-4 lead"
                      dangerouslySetInnerHTML={{
                        __html: homepage.mainDecription,
                      }}
                    />
                  )}

                  {/* App Links */}
                  {contactus && (
                    <div className="button-part d-flex gap-3 align-items-center">

                      <h6 className="mb-0 fw-bold border-0 p-0 text-dark">
                        Click To View :
                      </h6>

                      {contactus.userAppLink && (
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={contactus.userAppLink}
                          className="btn theme-btn px-4"
                        >
                          User App
                        </a>
                      )}

                      {contactus.driverAppLink && (
                        <a
                          target="_blank"
                          rel="noopener noreferrer"
                          href={contactus.driverAppLink}
                          className="btn theme-btn px-4"
                        >
                          Driver App
                        </a>
                      )}

                    </div>
                  )}

                </div>
              </div>
            </div>

            {/* Right Content - App Screenshots */}
            <div className="col-xl-6 col-lg-6">
              <div
                className="home-img d-none d-lg-flex justify-content-center"
                data-aos="fade-left"
              >

                {/* User App Phone */}
                <div className="phone mx-2">
                  <div
                    className="screen-slider swiper"
                    id="heroUserSlider"
                  >
                    <div className="swiper-wrapper">

                      {homepage?.userAppImages?.map((img, i) => (
                        <div
                          className="swiper-slide"
                          key={i}
                        >
                          <img
                            src={`${imageBaseUrl}${img}`}
                            className="screen-img"
                            alt="User App"
                            loading="lazy"
                          />
                        </div>
                      ))}

                    </div>
                  </div>
                </div>

                {/* Driver App Phone */}
                <div className="phone mx-2">
                  <div
                    className="screen-slider swiper"
                    id="heroDriverSlider"
                  >
                    <div className="swiper-wrapper">

                      {homepage?.driverAppImages?.map((img, i) => (
                        <div
                          className="swiper-slide"
                          key={i}
                        >
                          <img
                            src={`${imageBaseUrl}${img}`}
                            className="screen-img"
                            alt="Driver App"
                            loading="lazy"
                          />
                        </div>
                      ))}

                    </div>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>

        <img
          className="img-fluid car1"
          src="assets/images/car.png"
          alt="car"
        />

      </section>

      {/* Location Description */}
      <section className="section-b-space section-t-space content-section">
        <div className="container">

          {location.description ? (

            <div
              data-aos="fade-up"
              dangerouslySetInnerHTML={{
                __html: location.description,
              }}
            />

          ) : (

            <div
              data-aos="fade-up"
              className="text-center"
            >

              <h2>{location.name}</h2>

              <p className="lead">
                Cab services available in this {location.locationType}.
              </p>

              <Icon
                name="location"
                size={48}
                className="text-primary"
              />

              <p className="mt-3">
                More details coming soon. Book a ride with GK Cabs
                for the best fares!
              </p>

            </div>

          )}

        </div>
      </section>

    </div>
  );
}

export default LocationPage;

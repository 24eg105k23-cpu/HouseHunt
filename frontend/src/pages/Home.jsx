import { useState, useEffect } from 'react';
import { getProperties } from '../services/propertyService';
import PropertyCard from '../components/PropertyCard';

const Home = () => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const data = await getProperties();
        setProperties(data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch properties. Please try again later.');
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  if (loading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return <div className="container mt-4"><div className="alert alert-danger">{error}</div></div>;
  }

  return (
    <div className="container mt-4 mb-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-dark">Find Your Perfect Home</h1>
        <p className="lead text-muted">Browse our exclusive collection of premium rental properties.</p>
      </div>

      {properties.length === 0 ? (
        <div className="alert alert-info text-center">No properties available at the moment. Check back soon!</div>
      ) : (
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {properties.map(property => (
            <div className="col" key={property._id}>
              <PropertyCard property={property} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;

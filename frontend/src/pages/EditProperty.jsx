import { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { getPropertyById, updateProperty, uploadImage } from '../services/propertyService';

const EditProperty = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    contactNumber: '',
    amenities: '',
    images: []
  });

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        const data = await getPropertyById(id);
        setFormData({
          title: data.title || '',
          description: data.description || '',
          price: data.price || '',
          bedrooms: data.bedrooms || '',
          bathrooms: data.bathrooms || '',
          area: data.area || '',
          street: data.address?.street || '',
          city: data.address?.city || '',
          state: data.address?.state || '',
          zipCode: data.address?.zipCode || '',
          contactNumber: data.contactNumber || '',
          amenities: data.amenities ? data.amenities.join(', ') : '',
          images: data.images || []
        });
        setFetchLoading(false);
      } catch (err) {
        setError('Failed to fetch property details.');
        setFetchLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;
    
    setUploading(true);
    setError(null);
    
    try {
      const uploadedUrls = [];
      for (const file of files) {
        const url = await uploadImage(file);
        uploadedUrls.push(url);
      }
      
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, ...uploadedUrls]
      }));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload image(s)');
    } finally {
      setUploading(false);
    }
  };

  const removeImage = (indexToRemove) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, index) => index !== indexToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    
    try {
      const propertyData = {
        title: formData.title,
        description: formData.description,
        price: Number(formData.price),
        bedrooms: Number(formData.bedrooms),
        bathrooms: Number(formData.bathrooms),
        area: Number(formData.area),
        address: {
          street: formData.street,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode
        },
        contactNumber: formData.contactNumber,
        amenities: formData.amenities.split(',').map(a => a.trim()).filter(a => a),
        images: formData.images
      };

      await updateProperty(id, propertyData);
      alert('Property updated successfully!');
      navigate('/my-properties');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update property');
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="d-flex justify-content-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container mt-4 mb-5">
      <Link to="/my-properties" className="btn btn-outline-secondary mb-3">&larr; Back to My Properties</Link>
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-5">
              <h2 className="fw-bold mb-4">Edit Property</h2>
              
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <h5 className="mb-3 text-primary border-bottom pb-2">Basic Details</h5>
                <div className="mb-3">
                  <label className="form-label fw-bold">Title</label>
                  <input type="text" name="title" className="form-control" value={formData.title} onChange={handleChange} required />
                </div>
                
                <div className="mb-4">
                  <label className="form-label fw-bold">Description</label>
                  <textarea name="description" className="form-control" rows="4" value={formData.description} onChange={handleChange} required></textarea>
                </div>

                <div className="row mb-4">
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-bold">Price ($/mo)</label>
                    <input type="number" name="price" className="form-control" value={formData.price} onChange={handleChange} required min="0" />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-bold">Bedrooms</label>
                    <input type="number" name="bedrooms" className="form-control" value={formData.bedrooms} onChange={handleChange} required min="0" />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-bold">Bathrooms</label>
                    <input type="number" name="bathrooms" className="form-control" value={formData.bathrooms} onChange={handleChange} required min="0" />
                  </div>
                  <div className="col-md-3 mb-3">
                    <label className="form-label fw-bold">Area (sqft)</label>
                    <input type="number" name="area" className="form-control" value={formData.area} onChange={handleChange} required min="0" />
                  </div>
                </div>

                <h5 className="mb-3 text-primary border-bottom pb-2">Location</h5>
                <div className="mb-3">
                  <label className="form-label fw-bold">Street Address</label>
                  <input type="text" name="street" className="form-control" value={formData.street} onChange={handleChange} required />
                </div>
                <div className="row mb-4">
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-bold">City</label>
                    <input type="text" name="city" className="form-control" value={formData.city} onChange={handleChange} required />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-bold">State</label>
                    <input type="text" name="state" className="form-control" value={formData.state} onChange={handleChange} required />
                  </div>
                  <div className="col-md-4 mb-3">
                    <label className="form-label fw-bold">Zip Code</label>
                    <input type="text" name="zipCode" className="form-control" value={formData.zipCode} onChange={handleChange} required />
                  </div>
                </div>
                
                <h5 className="mb-3 text-primary border-bottom pb-2">Photos</h5>
                <div className="mb-4">
                  <label className="form-label fw-bold">Upload Images</label>
                  <input 
                    type="file" 
                    className="form-control" 
                    accept="image/*" 
                    multiple 
                    onChange={handleImageUpload} 
                    disabled={uploading}
                  />
                  {uploading && <div className="form-text text-primary">Uploading images... Please wait.</div>}
                  
                  {formData.images.length > 0 && (
                    <div className="d-flex flex-wrap gap-2 mt-3 p-3 bg-light rounded border">
                      {formData.images.map((imgUrl, index) => (
                        <div key={index} className="position-relative">
                          <img src={imgUrl} alt="Preview" className="img-thumbnail" style={{ width: '100px', height: '100px', objectFit: 'cover' }} />
                          <button 
                            type="button" 
                            className="btn btn-danger btn-sm position-absolute top-0 end-0 rounded-circle"
                            style={{ transform: 'translate(25%, -25%)', padding: '0.1rem 0.35rem' }}
                            onClick={() => removeImage(index)}
                          >
                            &times;
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <h5 className="mb-3 text-primary border-bottom pb-2">Additional Info</h5>
                <div className="mb-3">
                  <label className="form-label fw-bold">Contact Number</label>
                  <input type="text" name="contactNumber" className="form-control" value={formData.contactNumber} onChange={handleChange} required />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-bold">Amenities (comma separated)</label>
                  <input type="text" name="amenities" className="form-control" value={formData.amenities} onChange={handleChange} />
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-100 mt-3" disabled={loading || uploading}>
                  {loading ? 'Saving Changes...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProperty;

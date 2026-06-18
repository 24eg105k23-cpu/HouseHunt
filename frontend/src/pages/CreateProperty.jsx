import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProperty, uploadImage } from '../services/propertyService';

const CreateProperty = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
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

      await createProperty(propertyData);
      navigate('/my-properties');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create property');
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4 mb-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-5">
              <h2 className="fw-bold mb-4">List a New Property</h2>
              
              {error && <div className="alert alert-danger">{error}</div>}
              
              <form onSubmit={handleSubmit}>
                <h5 className="mb-3 text-primary border-bottom pb-2">Basic Details</h5>
                <div className="mb-3">
                  <label className="form-label fw-bold">Title</label>
                  <input type="text" name="title" className="form-control" value={formData.title} onChange={handleChange} required placeholder="E.g. Beautiful 2BHK Apartment" />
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
                  <input type="text" name="contactNumber" className="form-control" value={formData.contactNumber} onChange={handleChange} required placeholder="E.g. +1 234 567 8900" />
                </div>
                <div className="mb-4">
                  <label className="form-label fw-bold">Amenities (comma separated)</label>
                  <input type="text" name="amenities" className="form-control" value={formData.amenities} onChange={handleChange} placeholder="E.g. Pool, Gym, Parking" />
                </div>
                
                <div className="alert alert-info">
                  <i className="bi bi-info-circle me-2"></i>
                  Note: All new properties require admin approval before becoming visible to the public.
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-100 mt-3" disabled={loading || uploading}>
                  {loading ? 'Submitting...' : 'Submit Property'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateProperty;

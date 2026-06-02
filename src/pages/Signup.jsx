import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Droplet, AlertCircle, CheckCircle } from 'lucide-react';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import api from '../api';

function Signup() {
  const [formData, setFormData] = useState({
    fullName: '',
    age: '',
    email: '',
    phone: '',
    password: '',
    bloodGroup: '',
    ailments: '',
    category: 'Donor',
    role: 'user'
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.phone ||
      !formData.age ||
      !formData.bloodGroup
    ) {
      setError('Please fill all required fields');
      return;
    }

    if (
      parseInt(formData.age) < 18 &&
      formData.category === 'Donor'
    ) {
      setError('Donors must be at least 18 years old');
      return;
    }

    setLoading(true);

    try {
      await api.post('/auth/signup', formData);

      setSuccess(true);

      setTimeout(() => {
        navigate('/login');
      }, 2000);

    } catch (err) {
      setError(
        err.response?.data?.error || 'Failed to sign up'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">

        <div className="auth-brand">
          <Link to="/">
            <Droplet size={36} fill="#d32f2f" />
            <span>LifeBlood</span>
          </Link>
        </div>

        <div className="auth-card signup-card">

          <h2 className="auth-title">
            Create an Account
          </h2>

          <p className="auth-subtitle">
            Join us to save lives and make a difference
          </p>

          {error && (
            <div className="alert alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {success && (
            <div className="alert alert-success">
              <CheckCircle size={18} />
              <span>
                Registration successful! Redirecting to login...
              </span>
            </div>
          )}

          <form onSubmit={handleSignup} className="auth-form">

            {/* Full Name + Age */}
            <div className="form-row">
            

              <div className="form-group half">
                <label>Full Name *</label>

                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="John Doe"
                />
              </div>

              <div className="form-group half">
                <label>Age *</label>

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="25"
                />
              </div>

            </div>

            {/* Email + Phone */}
            <div className="form-row">

              <div className="form-group half">
                <label>Email *</label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                />
              </div>

              <div className="form-group half">
                <label>Phone Number *</label>

                <PhoneInput.default
                  country={'in'}
                  value={formData.phone}
                  onChange={(phone) =>
                    setFormData({
                      ...formData,
                      phone
                    })
                  }
                  inputStyle={{
                    width: '100%',
                    height: '45px',
                    borderRadius: '8px',
                    border: '1px solid #ccc',
                    fontSize: '14px'
                  }}
                  buttonStyle={{
                    borderTopLeftRadius: '8px',
                    borderBottomLeftRadius: '8px'
                  }}
                  containerStyle={{
                    width: '100%'
                  }}
                  placeholder="Enter phone number"
                />
              </div>

            </div>

            {/* Password */}
           <div className="form-group">
  <label>Password *</label>

  <input
    type="password"
    name="password"
    value={formData.password}
    onChange={handleChange}

    // ADDED: show text when clicked
    onFocus={() => setShowHint(true)}

    // ADDED: hide text when leaving field
    onBlur={() => setShowHint(false)}

    placeholder="Create a strong password"
  />

  {/* ADDED: helper text */}
  {showHint && (
    <small style={{ color: 'gray' }}>
      Use 8 or more characters with a mix of letters, numbers & symbols
    </small>
  )}
</div>

            {/* Blood Group + Category */}
            <div className="form-row">

              <div className="form-group half">
                <label>Blood Group *</label>

                <select
                  name="bloodGroup"
                  value={formData.bloodGroup}
                  onChange={handleChange}
                >
                  <option value="">Select</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                </select>
              </div>

              <div className="form-group half">
                <label>Request Category *</label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                >
                  <option value="Donor">Donor</option>
                  <option value="Receiver">Receiver</option>
                </select>
              </div>

            </div>

            {/* Ailments */}
            <div className="form-group">
              <label>Ailments (If any)</label>

              <textarea
                name="ailments"
                value={formData.ailments}
                onChange={handleChange}
                placeholder="List any medical conditions or medications..."
                rows="2"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? 'Signing up...' : 'Sign Up'}
            </button>

          </form>

          <p className="auth-footer">
            Already have an account?{' '}
            <Link to="/login">Log in</Link>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Signup;
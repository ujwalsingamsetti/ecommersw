import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useSelector(state => state.auth);
  const [activeTab, setActiveTab] = useState('profile');
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: 'Home',
      fullName: 'John Doe',
      phone: '+91 9876543210',
      address: '123 Main Street, Apartment 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      postalCode: '400001',
      isDefault: true
    }
  ]);
  const [showAddressForm, setShowAddressForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);

  const { register: registerProfile, handleSubmit: handleProfileSubmit, formState: { errors: profileErrors } } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || ''
    }
  });

  const { register: registerAddress, handleSubmit: handleAddressSubmit, reset: resetAddress, formState: { errors: addressErrors } } = useForm();

  const onProfileSubmit = (data) => {
    toast.success('Profile updated successfully!');
  };

  const onAddressSubmit = (data) => {
    if (editingAddress) {
      setAddresses(addresses.map(addr => 
        addr.id === editingAddress.id ? { ...data, id: editingAddress.id } : addr
      ));
      toast.success('Address updated successfully!');
    } else {
      const newAddress = { ...data, id: Date.now() };
      setAddresses([...addresses, newAddress]);
      toast.success('Address added successfully!');
    }
    setShowAddressForm(false);
    setEditingAddress(null);
    resetAddress();
  };

  const handleEditAddress = (address) => {
    setEditingAddress(address);
    setShowAddressForm(true);
    resetAddress(address);
  };

  const handleDeleteAddress = (addressId) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      setAddresses(addresses.filter(addr => addr.id !== addressId));
      toast.success('Address deleted successfully!');
    }
  };

  const setDefaultAddress = (addressId) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === addressId
    })));
    toast.success('Default address updated!');
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-navy mb-8">My Profile</h1>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8">
        <button
          onClick={() => setActiveTab('profile')}
          className={`px-6 py-3 rounded-lg font-medium ${
            activeTab === 'profile' ? 'bg-navy text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Profile Information
        </button>
        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-6 py-3 rounded-lg font-medium ${
            activeTab === 'addresses' ? 'bg-navy text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Addresses
        </button>
      </div>

      {/* Profile Tab */}
      {activeTab === 'profile' && (
        <div className="max-w-2xl">
          <div className="card">
            <h2 className="text-xl font-semibold text-navy mb-6">Personal Information</h2>
            
            <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-6">
              <div>
                <label className="form-label">Full Name</label>
                <input
                  {...registerProfile('name', { required: 'Name is required' })}
                  className="form-input"
                  placeholder="Enter your full name"
                />
                {profileErrors.name && <p className="form-error">{profileErrors.name.message}</p>}
              </div>

              <div>
                <label className="form-label">Email Address</label>
                <input
                  {...registerProfile('email', { 
                    required: 'Email is required',
                    pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' }
                  })}
                  type="email"
                  className="form-input"
                  placeholder="Enter your email"
                />
                {profileErrors.email && <p className="form-error">{profileErrors.email.message}</p>}
              </div>

              <div>
                <label className="form-label">Phone Number</label>
                <input
                  {...registerProfile('phone')}
                  type="tel"
                  className="form-input"
                  placeholder="Enter your phone number"
                />
              </div>

              <button type="submit" className="btn-primary">
                Update Profile
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Addresses Tab */}
      {activeTab === 'addresses' && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-navy">Saved Addresses</h2>
            <button
              onClick={() => {
                setShowAddressForm(true);
                setEditingAddress(null);
                resetAddress();
              }}
              className="btn-primary"
            >
              + Add New Address
            </button>
          </div>

          {/* Address List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {addresses.map((address) => (
              <div key={address.id} className="card relative">
                {address.isDefault && (
                  <span className="absolute top-4 right-4 bg-green-100 text-green-800 text-xs px-2 py-1 rounded">
                    Default
                  </span>
                )}
                
                <div className="mb-4">
                  <h3 className="font-semibold text-navy">{address.type}</h3>
                  <p className="font-medium">{address.fullName}</p>
                  <p className="text-gray-600">{address.phone}</p>
                </div>
                
                <div className="text-gray-700 mb-4">
                  <p>{address.address}</p>
                  <p>{address.city}, {address.state} - {address.postalCode}</p>
                  <p>India</p>
                </div>
                
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEditAddress(address)}
                    className="text-blue-600 hover:text-blue-800 text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteAddress(address.id)}
                    className="text-red-600 hover:text-red-800 text-sm"
                  >
                    Delete
                  </button>
                  {!address.isDefault && (
                    <button
                      onClick={() => setDefaultAddress(address.id)}
                      className="text-green-600 hover:text-green-800 text-sm"
                    >
                      Set Default
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Address Form Modal */}
          {showAddressForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-6 rounded-lg w-full max-w-md max-h-screen overflow-y-auto">
                <h3 className="text-xl font-bold mb-4">
                  {editingAddress ? 'Edit Address' : 'Add New Address'}
                </h3>
                
                <form onSubmit={handleAddressSubmit(onAddressSubmit)} className="space-y-4">
                  <div>
                    <label className="form-label">Address Type</label>
                    <select
                      {...registerAddress('type', { required: 'Address type is required' })}
                      className="form-input"
                    >
                      <option value="">Select Type</option>
                      <option value="Home">Home</option>
                      <option value="Work">Work</option>
                      <option value="Other">Other</option>
                    </select>
                    {addressErrors.type && <p className="form-error">{addressErrors.type.message}</p>}
                  </div>

                  <div>
                    <label className="form-label">Full Name</label>
                    <input
                      {...registerAddress('fullName', { required: 'Full name is required' })}
                      className="form-input"
                      placeholder="Enter full name"
                    />
                    {addressErrors.fullName && <p className="form-error">{addressErrors.fullName.message}</p>}
                  </div>

                  <div>
                    <label className="form-label">Phone Number</label>
                    <input
                      {...registerAddress('phone', { required: 'Phone number is required' })}
                      type="tel"
                      className="form-input"
                      placeholder="Enter phone number"
                    />
                    {addressErrors.phone && <p className="form-error">{addressErrors.phone.message}</p>}
                  </div>

                  <div>
                    <label className="form-label">Address</label>
                    <textarea
                      {...registerAddress('address', { required: 'Address is required' })}
                      className="form-input"
                      rows="3"
                      placeholder="Enter complete address"
                    />
                    {addressErrors.address && <p className="form-error">{addressErrors.address.message}</p>}
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">City</label>
                      <input
                        {...registerAddress('city', { required: 'City is required' })}
                        className="form-input"
                        placeholder="City"
                      />
                      {addressErrors.city && <p className="form-error">{addressErrors.city.message}</p>}
                    </div>

                    <div>
                      <label className="form-label">State</label>
                      <input
                        {...registerAddress('state', { required: 'State is required' })}
                        className="form-input"
                        placeholder="State"
                      />
                      {addressErrors.state && <p className="form-error">{addressErrors.state.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Postal Code</label>
                    <input
                      {...registerAddress('postalCode', { required: 'Postal code is required' })}
                      className="form-input"
                      placeholder="Postal Code"
                    />
                    {addressErrors.postalCode && <p className="form-error">{addressErrors.postalCode.message}</p>}
                  </div>

                  <div className="flex space-x-4">
                    <button type="submit" className="btn-primary flex-1">
                      {editingAddress ? 'Update' : 'Add'} Address
                    </button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setShowAddressForm(false);
                        setEditingAddress(null);
                      }}
                      className="btn-outline flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Profile;
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';

const Contact = () => {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Message sent successfully! We\'ll get back to you soon.');
      reset();
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold text-navy mb-4">📞 Contact Us</h1>
        <p className="text-gray-600 text-lg">We'd love to hear from you. Send us a message!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Contact Form */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-navy mb-6">Send us a Message</h2>
          
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="form-label">Full Name</label>
              <input
                {...register('name', { required: 'Name is required' })}
                className="form-input"
                placeholder="Enter your full name"
              />
              {errors.name && <p className="form-error">{errors.name.message}</p>}
            </div>

            <div>
              <label className="form-label">Email Address</label>
              <input
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email address'
                  }
                })}
                type="email"
                className="form-input"
                placeholder="Enter your email"
              />
              {errors.email && <p className="form-error">{errors.email.message}</p>}
            </div>

            <div>
              <label className="form-label">Phone Number</label>
              <input
                {...register('phone')}
                type="tel"
                className="form-input"
                placeholder="Enter your phone number"
              />
            </div>

            <div>
              <label className="form-label">Subject</label>
              <input
                {...register('subject', { required: 'Subject is required' })}
                className="form-input"
                placeholder="What is this about?"
              />
              {errors.subject && <p className="form-error">{errors.subject.message}</p>}
            </div>

            <div>
              <label className="form-label">Message</label>
              <textarea
                {...register('message', { required: 'Message is required' })}
                rows="5"
                className="form-input"
                placeholder="Tell us more about your inquiry..."
              ></textarea>
              {errors.message && <p className="form-error">{errors.message.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full"
            >
              {loading ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>

        {/* Contact Information */}
        <div className="space-y-6">
          <div className="card">
            <h3 className="text-xl font-semibold text-navy mb-4">Get in Touch</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-soft-blue rounded-full flex items-center justify-center">
                  📍
                </div>
                <div>
                  <p className="font-semibold">Address</p>
                  <p className="text-gray-600">123 Business Street, Mumbai, Maharashtra 400001</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-soft-blue rounded-full flex items-center justify-center">
                  📞
                </div>
                <div>
                  <p className="font-semibold">Phone</p>
                  <p className="text-gray-600">+91 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-soft-blue rounded-full flex items-center justify-center">
                  ✉️
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-600">support@ujwalecommerce.com</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-soft-blue rounded-full flex items-center justify-center">
                  🕒
                </div>
                <div>
                  <p className="font-semibold">Business Hours</p>
                  <p className="text-gray-600">Mon - Fri: 9:00 AM - 6:00 PM</p>
                  <p className="text-gray-600">Sat - Sun: 10:00 AM - 4:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold text-navy mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700">
                f
              </a>
              <a href="#" className="w-10 h-10 bg-blue-400 text-white rounded-full flex items-center justify-center hover:bg-blue-500">
                t
              </a>
              <a href="#" className="w-10 h-10 bg-pink-600 text-white rounded-full flex items-center justify-center hover:bg-pink-700">
                i
              </a>
              <a href="#" className="w-10 h-10 bg-blue-800 text-white rounded-full flex items-center justify-center hover:bg-blue-900">
                in
              </a>
            </div>
          </div>

          <div className="card">
            <h3 className="text-xl font-semibold text-navy mb-4">FAQ</h3>
            <div className="space-y-3">
              <details className="group">
                <summary className="font-semibold cursor-pointer hover:text-soft-blue">
                  What are your shipping charges?
                </summary>
                <p className="text-gray-600 mt-2">We offer free shipping on orders above ₹500. For orders below ₹500, shipping charges are ₹50.</p>
              </details>
              
              <details className="group">
                <summary className="font-semibold cursor-pointer hover:text-soft-blue">
                  How long does delivery take?
                </summary>
                <p className="text-gray-600 mt-2">Standard delivery takes 3-5 business days. Express delivery is available for 1-2 business days.</p>
              </details>
              
              <details className="group">
                <summary className="font-semibold cursor-pointer hover:text-soft-blue">
                  What is your return policy?
                </summary>
                <p className="text-gray-600 mt-2">We offer 30-day returns on most items. Products must be in original condition with tags attached.</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
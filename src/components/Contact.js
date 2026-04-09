
import React, { useState } from 'react';

function Contact() {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    message: ''
  });
  
  const [submitMessage, setSubmitMessage] = useState('');
  
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitMessage('✅ Message envoyé avec succès !');
    setFormData({ nom: '', email: '', message: '' });
    setTimeout(() => setSubmitMessage(''), 3000);
  };
  
  return (
    <div className="card">
      <h2>📧 Contactez-nous</h2>
      <p>N'hésitez pas à nous envoyer vos questions ou suggestions.</p>
      
      {submitMessage && (
        <div className="notification">
          {submitMessage}
        </div>
      )}
      
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Nom complet :</label>
          <input
            type="text"
            name="nom"
            value={formData.nom}
            onChange={handleChange}
            required
            placeholder="Votre nom"
          />
        </div>
        
        <div className="form-group">
          <label>Email :</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            placeholder="votre@email.com"
          />
        </div>
        
        <div className="form-group">
          <label>Message :</label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            placeholder="Votre message..."
          ></textarea>
        </div>
        
        <button type="submit" className="btn btn-primary">
          📤 Envoyer le message
        </button>
      </form>
    </div>
  );
}

export default Contact;
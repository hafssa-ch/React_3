
import React, { useState, useEffect } from 'react';

function Notifications() {
  const [notifications, setNotifications] = useState(0);
  
  useEffect(() => {
    // Simulation de nouvelles notifications
    const interval = setInterval(() => {
      if (notifications < 10) {
        setNotifications(prev => prev + 1);
      }
    }, 10000);
    
    return () => clearInterval(interval);
  }, [notifications]);
  
  const clearNotifications = () => {
    setNotifications(0);
  };
  
  return (
    <>
      {notifications > 0 && (
        <div className="notification">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              🔔 Vous avez <strong>{notifications}</strong> nouvelle{notifications > 1 ? 's' : ''} notification{notifications > 1 ? 's' : ''} !
            </div>
            <button className="btn btn-primary" onClick={clearNotifications} style={{ padding: '5px 10px', fontSize: '0.9rem' }}>
              ✓ Marquer comme lu
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Notifications;
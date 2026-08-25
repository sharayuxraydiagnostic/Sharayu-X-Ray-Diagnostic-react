import React, { useState } from 'react';

export default function LocationPicker({ value, onChange, error }) {
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState('');

  const useCurrentLocation = () => {
    if (!navigator.geolocation) {
      setGeoError('Location is not supported on this device/browser.');
      return;
    }
    setLocating(true);
    setGeoError('');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        onChange({
          ...value,
          currentLocationLat: latitude,
          currentLocationLng: longitude,
          currentLocationAddress: `Lat ${latitude.toFixed(5)}, Lng ${longitude.toFixed(5)}`,
        });
        setLocating(false);
      },
      () => {
        setGeoError('Could not access your location. Please allow location access or enter it manually below.');
        setLocating(false);
      }
    );
  };

  const clearCurrentLocation = () => {
    onChange({ ...value, currentLocationLat: null, currentLocationLng: null, currentLocationAddress: '' });
  };

  const hasCurrent = !!value.currentLocationLat;

  return (
    <div className="field">
      <label>Your Location</label>

      {!hasCurrent ? (
        <button type="button" onClick={useCurrentLocation} className="btn btn-outline" style={{ color: 'var(--navy-800)', border: '1.5px solid var(--border)', marginBottom: 10 }} disabled={locating}>
          {locating ? <span className="spinner" style={{ borderTopColor: 'var(--navy-800)', borderColor: 'rgba(11,45,72,0.25)' }} /> : '📍'} {locating ? 'Getting location…' : 'Use My Current Location'}
        </button>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--teal-100)', borderRadius: 10, padding: '10px 14px', marginBottom: 10, fontSize: 13.5 }}>
          <span>📍 {value.currentLocationAddress}</span>
          <button type="button" onClick={clearCurrentLocation} style={{ marginLeft: 'auto', background: 'none', border: 'none', color: 'var(--danger)', fontSize: 13 }}>Remove</button>
        </div>
      )}

      {geoError && <div className="error" style={{ marginBottom: 8 }}>{geoError}</div>}

      <input
        type="text"
        placeholder="Or type your address / locality manually"
        value={value.manualLocation || ''}
        onChange={(e) => onChange({ ...value, manualLocation: e.target.value })}
      />
      <div className="field-hint">You can use both options together. At least one is required.</div>
      {error && <div className="error">{error}</div>}
    </div>
  );
}

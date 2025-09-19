import React, { useState } from 'react'
import { MapPin, Globe, Search } from 'lucide-react'

const CoordinateInput = ({ coordinates, onChange }) => {
  const [inputMode, setInputMode] = useState('latlng')
  const [localCoords, setLocalCoords] = useState(coordinates || { lat: '', lng: '' })
  const [placeName, setPlaceName] = useState('')

  const handleLatLngChange = (field, value) => {
    const newCoords = { ...localCoords, [field]: value }
    setLocalCoords(newCoords)
    onChange?.(newCoords)
  }

  const handlePlaceSearch = () => {
    // Mock geocoding - in a real app this would use a geocoding service
    const mockCoordinates = {
      lat: 40.7128 + (Math.random() - 0.5) * 0.1,
      lng: -74.0060 + (Math.random() - 0.5) * 0.1
    }
    setLocalCoords(mockCoordinates)
    onChange?.(mockCoordinates)
  }

  return (
    <div className="space-y-6">
      <div className="card p-6">
        <div className="flex items-center space-x-3 mb-6">
          <MapPin className="text-primary" size={24} />
          <h3 className="text-lg font-semibold">AR Scene Coordinates</h3>
        </div>

        {/* Input Mode Toggle */}
        <div className="flex space-x-2 mb-6 bg-bg rounded-lg p-1">
          <button
            onClick={() => setInputMode('latlng')}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              inputMode === 'latlng'
                ? 'bg-primary text-white'
                : 'text-muted hover:text-text'
            }`}
          >
            Lat/Lng
          </button>
          <button
            onClick={() => setInputMode('placename')}
            className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              inputMode === 'placename'
                ? 'bg-primary text-white'
                : 'text-muted hover:text-text'
            }`}
          >
            Place Name
          </button>
        </div>

        {inputMode === 'latlng' ? (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Latitude</label>
                <input
                  type="number"
                  step="any"
                  value={localCoords.lat}
                  onChange={(e) => handleLatLngChange('lat', e.target.value)}
                  className="input w-full"
                  placeholder="40.7128"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Longitude</label>
                <input
                  type="number"
                  step="any"
                  value={localCoords.lng}
                  onChange={(e) => handleLatLngChange('lng', e.target.value)}
                  className="input w-full"
                  placeholder="-74.0060"
                />
              </div>
            </div>
            
            {localCoords.lat && localCoords.lng && (
              <div className="bg-bg rounded-md p-4">
                <div className="flex items-center space-x-2 text-sm text-muted mb-2">
                  <Globe size={14} />
                  <span>Current Position</span>
                </div>
                <div className="font-mono text-sm">
                  {parseFloat(localCoords.lat).toFixed(6)}, {parseFloat(localCoords.lng).toFixed(6)}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Search for a place</label>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={placeName}
                  onChange={(e) => setPlaceName(e.target.value)}
                  className="input flex-1"
                  placeholder="Enter location name..."
                />
                <button
                  onClick={handlePlaceSearch}
                  className="btn-primary flex items-center space-x-2"
                >
                  <Search size={16} />
                  <span>Search</span>
                </button>
              </div>
            </div>
            
            {localCoords.lat && localCoords.lng && (
              <div className="bg-bg rounded-md p-4">
                <div className="text-sm text-muted mb-1">Found coordinates:</div>
                <div className="font-mono text-sm">
                  {parseFloat(localCoords.lat).toFixed(6)}, {parseFloat(localCoords.lng).toFixed(6)}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Coordinate Preview */}
      <div className="card p-6">
        <h4 className="font-medium mb-4">Preview</h4>
        <div className="bg-bg rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-gray-600">
          <div className="text-center text-muted">
            <Globe size={32} className="mx-auto mb-2" />
            <p className="text-sm">Map preview would appear here</p>
            <p className="text-xs">Showing AR scene placement</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CoordinateInput
import React, { useState } from 'react';
import { User, Baby, Users } from 'lucide-react';

export default function ShoeSizeConverter() {
  const [category, setCategory] = useState('Adults');
  const [gender, setGender] = useState('Men');
  const [region, setRegion] = useState('US/Canada');
  const [inputSize, setInputSize] = useState('9');
  const [footLength, setFootLength] = useState('25.0');
  const [measureMode, setMeasureMode] = useState('size'); // 'size' or 'measure'

  // Accurate conversion tables based on standard shoe sizing
  const convertShoeSize = () => {
    if (measureMode === 'measure') {
      return convertFromLength(parseFloat(footLength), category, gender);
    } else {
      return convertFromSize(parseFloat(inputSize), region, category, gender);
    }
  };

  // Convert from foot length (cm) to all sizes
  const convertFromLength = (cm, cat, gend) => {
    if (isNaN(cm) || cm <= 0) return null;
    
    if (cat === 'Adults') {
      if (gend === 'Men') {
        const usSize = (cm - 22.0) / 0.847;
        return {
          US: usSize.toFixed(1),
          GB: (usSize - 1).toFixed(1),
          EU: (usSize * 1.27 + 32).toFixed(0),
          JP: (cm).toFixed(1),
          CN: (cm * 1.5).toFixed(0)
        };
      } else {
        const usWomenSize = (cm - 20.6) / 0.847;
        return {
          US: usWomenSize.toFixed(1),
          GB: (usWomenSize - 2).toFixed(1),
          EU: (usWomenSize * 1.27 + 30).toFixed(0),
          JP: (cm).toFixed(1),
          CN: (cm * 1.5).toFixed(0)
        };
      }
    } else if (cat === 'Kids') {
      const usKidsSize = (cm - 15.0) / 0.847;
      return {
        US: usKidsSize.toFixed(1),
        GB: (usKidsSize - 1).toFixed(1),
        EU: (usKidsSize + 17).toFixed(0),
        JP: (cm).toFixed(1),
        CN: (cm * 1.5).toFixed(0)
      };
    } else {
      const usToddlerSize = (cm - 8.0) / 0.847;
      return {
        US: usToddlerSize.toFixed(1),
        GB: (usToddlerSize - 1).toFixed(1),
        EU: (usToddlerSize + 16).toFixed(0),
        JP: (cm).toFixed(1),
        CN: (cm * 1.5).toFixed(0)
      };
    }
  };

  // Convert from size to all other sizes
  const convertFromSize = (size, fromRegion, cat, gend) => {
    if (isNaN(size) || size <= 0) return null;

    let usSize;
    
    // First convert to US size
    if (cat === 'Adults') {
      switch(fromRegion) {
        case 'US/Canada':
          usSize = size;
          break;
        case 'UK':
          usSize = gend === 'Men' ? size + 1 : size + 2;
          break;
        case 'Europe':
          usSize = gend === 'Men' ? (size - 32) / 1.27 : (size - 30) / 1.27;
          break;
        case 'Japan':
          usSize = gend === 'Men' ? (size - 22.0) / 0.847 : (size - 20.6) / 0.847;
          break;
        case 'China':
          usSize = gend === 'Men' ? ((size / 1.5) - 22.0) / 0.847 : ((size / 1.5) - 20.6) / 0.847;
          break;
        default:
          usSize = size;
      }
      
      // Convert from US to all other regions
      return {
        US: usSize.toFixed(1),
        GB: (gend === 'Men' ? usSize - 1 : usSize - 2).toFixed(1),
        EU: (gend === 'Men' ? usSize * 1.27 + 32 : usSize * 1.27 + 30).toFixed(0),
        JP: (gend === 'Men' ? usSize * 0.847 + 22.0 : usSize * 0.847 + 20.6).toFixed(1),
        CN: (gend === 'Men' ? (usSize * 0.847 + 22.0) * 1.5 : (usSize * 0.847 + 20.6) * 1.5).toFixed(0)
      };
    } else if (cat === 'Kids') {
      switch(fromRegion) {
        case 'US/Canada':
          usSize = size;
          break;
        case 'UK':
          usSize = size + 1;
          break;
        case 'Europe':
          usSize = size - 17;
          break;
        case 'Japan':
          usSize = (size - 15.0) / 0.847;
          break;
        case 'China':
          usSize = ((size / 1.5) - 15.0) / 0.847;
          break;
        default:
          usSize = size;
      }
      
      return {
        US: usSize.toFixed(1),
        GB: (usSize - 1).toFixed(1),
        EU: (usSize + 17).toFixed(0),
        JP: (usSize * 0.847 + 15.0).toFixed(1),
        CN: ((usSize * 0.847 + 15.0) * 1.5).toFixed(0)
      };
    } else {
      switch(fromRegion) {
        case 'US/Canada':
          usSize = size;
          break;
        case 'UK':
          usSize = size + 1;
          break;
        case 'Europe':
          usSize = size - 16;
          break;
        case 'Japan':
          usSize = (size - 8.0) / 0.847;
          break;
        case 'China':
          usSize = ((size / 1.5) - 8.0) / 0.847;
          break;
        default:
          usSize = size;
      }
      
      return {
        US: usSize.toFixed(1),
        GB: (usSize - 1).toFixed(1),
        EU: (usSize + 16).toFixed(0),
        JP: (usSize * 0.847 + 8.0).toFixed(1),
        CN: ((usSize * 0.847 + 8.0) * 1.5).toFixed(0)
      };
    }
  };

  const results = convertShoeSize();

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SS</span>
            </div>
            <h1 className="text-xl font-semibold text-gray-800">Shoe Size Converter</h1>
          </div>
        </div>

        {/* Main Title */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Find Your Perfect Shoe Size!</h2>
          <p className="text-gray-600">Convert shoe sizes instantly between US, UK, Europe, Japan, and China</p>
        </div>

        {/* Category Selection */}
        <div className="mb-8">
          <p className="text-center text-sm text-gray-600 mb-4">Who is this for?</p>
          <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
            <button
              onClick={() => setCategory('Adults')}
              className={`p-6 rounded-xl border-2 transition-all ${
                category === 'Adults'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                  category === 'Adults' ? 'bg-purple-500' : 'bg-gray-300'
                }`}>
                  <User className={`w-6 h-6 ${category === 'Adults' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <span className="font-semibold text-gray-800">Adults</span>
                <span className="text-xs text-gray-500">age 18+</span>
              </div>
            </button>

            <button
              onClick={() => setCategory('Kids')}
              className={`p-6 rounded-xl border-2 transition-all ${
                category === 'Kids'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                  category === 'Kids' ? 'bg-purple-500' : 'bg-gray-300'
                }`}>
                  <Users className={`w-6 h-6 ${category === 'Kids' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <span className="font-semibold text-gray-800">Kids</span>
                <span className="text-xs text-gray-500">age 6-18</span>
              </div>
            </button>

            <button
              onClick={() => setCategory('Toddlers')}
              className={`p-6 rounded-xl border-2 transition-all ${
                category === 'Toddlers'
                  ? 'border-purple-500 bg-purple-50'
                  : 'border-gray-200 hover:border-purple-300'
              }`}
            >
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${
                  category === 'Toddlers' ? 'bg-purple-500' : 'bg-gray-300'
                }`}>
                  <Baby className={`w-6 h-6 ${category === 'Toddlers' ? 'text-white' : 'text-gray-600'}`} />
                </div>
                <span className="font-semibold text-gray-800">Toddlers</span>
                <span className="text-xs text-gray-500">age 0-5</span>
              </div>
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Left Side - Enter Size */}
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Enter your size</h3>
            
            {/* Gender Selection */}
            {category === 'Adults' && (
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Gender</label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setGender('Men')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                      gender === 'Men'
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Men
                  </button>
                  <button
                    onClick={() => setGender('Women')}
                    className={`flex-1 py-2 px-4 rounded-lg font-medium transition-all ${
                      gender === 'Women'
                        ? 'bg-purple-500 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Women
                  </button>
                </div>
              </div>
            )}

            {/* Region Selection */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select your region</label>
              <select
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-purple-500"
              >
                <option value="US/Canada">US/Canada</option>
                <option value="UK">UK</option>
                <option value="Europe">Europe</option>
                <option value="Japan">Japan</option>
                <option value="China">China</option>
              </select>
            </div>

            {/* Size Input */}
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Your shoe size</label>
              <div className="relative">
                <input
                  type="range"
                  min="1"
                  max="20"
                  step="0.5"
                  value={inputSize}
                  onChange={(e) => {
                    setInputSize(e.target.value);
                    setMeasureMode('size');
                  }}
                  className="w-full h-2 bg-purple-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-2">
                  <span>1</span>
                  <span className="text-2xl font-bold text-purple-600">{inputSize}</span>
                  <span>20</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Measure Foot */}
          <div className="bg-pink-50 rounded-xl shadow-sm p-6 border-2 border-pink-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">Or measure your foot</h3>
              <button className="px-4 py-1 bg-purple-500 text-white text-sm rounded-full font-medium">
                Beta
              </button>
            </div>
            
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-2">Foot length</label>
              <div className="flex items-center gap-2">
                <span className="text-4xl font-bold text-pink-600">{footLength} cm</span>
              </div>
            </div>

            <div className="relative mb-4">
              <input
                type="range"
                min="10"
                max="35"
                step="0.1"
                value={footLength}
                onChange={(e) => {
                  setFootLength(e.target.value);
                  setMeasureMode('measure');
                }}
                className="w-full h-2 bg-pink-300 rounded-lg appearance-none cursor-pointer"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>10</span>
                <span>35</span>
              </div>
            </div>

            <p className="text-xs text-gray-600 text-center mt-4">
              Place your foot on a ruler and measure from heel to toe
            </p>
          </div>
        </div>

        {/* Results */}
        {results && (
          <div>
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-6">
              Your size in different regions
            </h3>
            <div className="grid grid-cols-5 gap-4">
              <div className="bg-blue-50 rounded-xl p-6 text-center border-2 border-blue-200">
                <div className="text-sm text-gray-600 mb-1">US</div>
                <div className="text-xs text-gray-500 mb-2">US/Canada</div>
                <div className="text-4xl font-bold text-gray-900">{results.US}</div>
              </div>

              <div className="bg-red-50 rounded-xl p-6 text-center border-2 border-red-200">
                <div className="text-sm text-gray-600 mb-1">GB</div>
                <div className="text-xs text-gray-500 mb-2">UK/Australia</div>
                <div className="text-4xl font-bold text-gray-900">{results.GB}</div>
              </div>

              <div className="bg-purple-50 rounded-xl p-6 text-center border-2 border-purple-200">
                <div className="text-sm text-gray-600 mb-1">EU</div>
                <div className="text-xs text-gray-500 mb-2">Europe</div>
                <div className="text-4xl font-bold text-gray-900">{results.EU}</div>
              </div>

              <div className="bg-green-50 rounded-xl p-6 text-center border-2 border-green-200">
                <div className="text-sm text-gray-600 mb-1">JP</div>
                <div className="text-xs text-gray-500 mb-2">Japan/Korea</div>
                <div className="text-4xl font-bold text-gray-900">{results.JP}</div>
              </div>

              <div className="bg-yellow-50 rounded-xl p-6 text-center border-2 border-yellow-200">
                <div className="text-sm text-gray-600 mb-1">CN</div>
                <div className="text-xs text-gray-500 mb-2">China</div>
                <div className="text-4xl font-bold text-gray-900">{results.CN}</div>
              </div>
            </div>

            <p className="text-center text-sm text-gray-500 mt-4">
              Foot Length: <span className="font-semibold">{measureMode === 'measure' ? footLength : results.JP} cm (10 inches)</span>
            </p>
          </div>
        )}
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
          border: none;
          box-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
}
'use client';

export default function IndiaMap() {
  return (
    <div className="md:col-span-1">
      <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200">
        <h3 className="text-lg font-bold text-gray-800 mb-4">India</h3>

        {/* Simplified colorful India map representation */}
        <div className="relative w-full aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg overflow-hidden">
          {/* This is a simplified SVG representation of India */}
          <svg
            viewBox="0 0 400 500"
            className="w-full h-full"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Background */}
            <rect width="400" height="500" fill="#e0e7ff" />

            {/* Simplified India map outline with different states colored */}
            <g>
              {/* Northern regions */}
              <polygon
                points="100,80 130,60 150,80 140,110 110,100"
                fill="#FF6B6B"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Himachal Pradesh */}
              <polygon
                points="110,100 140,110 150,140 130,145 105,125"
                fill="#4ECDC4"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Punjab */}
              <polygon
                points="80,100 105,100 110,135 85,130"
                fill="#FFE66D"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Haryana */}
              <polygon
                points="105,130 125,135 130,165 110,160"
                fill="#95E1D3"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Delhi */}
              <circle cx="118" cy="145" r="8" fill="#FF6B6B" stroke="#333" strokeWidth="1" />

              {/* Uttar Pradesh */}
              <polygon
                points="110,160 150,155 160,200 130,210"
                fill="#F38181"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Bihar */}
              <polygon
                points="150,155 180,150 190,190 160,200"
                fill="#AA96DA"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Jharkhand */}
              <polygon
                points="160,200 190,190 200,230 170,240"
                fill="#FCBAD3"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Rajasthan */}
              <polygon
                points="80,150 110,160 125,200 85,210"
                fill="#A8D8EA"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Gujarrat */}
              <polygon
                points="80,210 125,200 140,260 95,270"
                fill="#FF6B9D"
                stroke="#333"
                strokeWidth="1"
              />
              {/* Maharashtra */}
              <polygon
                points="125,210 170,200 180,280 135,290"
                fill="#C7CEEA"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Madhya Pradesh */}
              <polygon
                points="115,200 160,200 170,240 130,250"
                fill="#B5EAD7"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Chhattisgarh */}
              <polygon
                points="160,240 200,230 210,280 170,290"
                fill="#FFD3B6"
                stroke="#333"
                strokeWidth="1"
              />

              {/* West Bengal */}
              <polygon
                points="190,190 220,185 230,230 200,240"
                fill="#FFAAA5"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Odisha */}
              <polygon
                points="200,240 230,230 240,280 210,290"
                fill="#FF8B94"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Andhra Pradesh */}
              <polygon
                points="180,280 230,270 240,330 190,340"
                fill="#A0D995"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Karnataka */}
              <polygon
                points="150,290 190,280 200,350 160,360"
                fill="#BDB2FF"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Tamil Nadu */}
              <polygon
                points="190,340 220,330 225,400 195,410"
                fill="#FFC6FF"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Kerala */}
              <polygon
                points="175,360 195,350 200,420 180,425"
                fill="#8DDFCB"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Telangana */}
              <polygon
                points="210,270 240,260 245,320 220,330"
                fill="#FFE4B5"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Assam */}
              <polygon
                points="210,120 250,110 260,160 220,165"
                fill="#E0BBE4"
                stroke="#333"
                strokeWidth="1"
              />

              {/* Other NE States */}
              <polygon
                points="250,110 280,115 285,145 260,140"
                fill="#D4A5FF"
                stroke="#333"
                strokeWidth="1"
              />
            </g>
          </svg>

          {/* Legend at bottom */}
          <div className="absolute bottom-0 left-0 right-0 bg-white bg-opacity-90 px-2 py-1 text-xs text-gray-600">
            <p className="text-center">Interactive map - Select states via dropdown</p>
          </div>
        </div>
      </div>
    </div>
  );
}

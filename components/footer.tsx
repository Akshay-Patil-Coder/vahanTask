'use client';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-6 px-4 md:px-8 mt-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 text-sm">
          <div>
            <h4 className="font-bold text-white mb-2">NIC</h4>
            <p className="text-xs">National Informatics Centre</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">VAHAN 4.0</h4>
            <p className="text-xs">(Citizen Services)</p>
          </div>
          <div>
            <h4 className="font-bold text-white mb-2">Ministry</h4>
            <p className="text-xs">Ministry of Road Transport & Highways (MoRTH)</p>
            <p className="text-xs mt-1">Government of India</p>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-4 text-xs text-center">
          <p className="mb-1">
            VAHAN 4.0 (Citizen Services) Build Version:0507202616001
          </p>
          <p className="mb-3">
            Best viewed in Google Chrome | This Website belongs to Ministry of Road Transport &
            Highways (MoRTH)
          </p>
          <p className="text-gray-500">
            © 2024 VAHAN. All rights reserved. | Last Updated: May 2026
          </p>
        </div>
      </div>
    </footer>
  );
}

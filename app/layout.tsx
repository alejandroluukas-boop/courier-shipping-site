'use client';

import { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');

  return (
    <html lang="en">
      <body>
        <div className="min-h-screen flex flex-col">
          <nav className="bg-blue-600 text-white shadow-lg">
            <div className="container flex justify-between items-center py-4">
              <Link href="/" className="text-2xl font-bold">
                SwiftShip
              </Link>
              <div className="flex gap-6">
                {!isAdmin ? (
                  <>
                    <Link href="/" className="hover:text-blue-200 transition">
                      Home
                    </Link>
                    <Link href="/track" className="hover:text-blue-200 transition">
                      Track Shipment
                    </Link>
                    <Link href="/shipping" className="hover:text-blue-200 transition">
                      Send Shipment
                    </Link>
                    <Link href="/admin/login" className="hover:text-blue-200 transition">
                      Admin
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/admin/dashboard" className="hover:text-blue-200 transition">
                      Dashboard
                    </Link>
                    <Link href="/admin/shipments" className="hover:text-blue-200 transition">
                      Shipments
                    </Link>
                    <Link href="/admin/tracking-numbers" className="hover:text-blue-200 transition">
                      Tracking Numbers
                    </Link>
                    <Link href="/admin/carriers" className="hover:text-blue-200 transition">
                      Carriers
                    </Link>
                    <Link href="/admin/insurance" className="hover:text-blue-200 transition">
                      Insurance
                    </Link>
                    <Link href="/" className="hover:text-blue-200 transition">
                      Logout
                    </Link>
                  </>
                )}
              </div>
            </div>
          </nav>

          <main className="flex-grow">
            {children}
          </main>

          <footer className="bg-gray-800 text-white py-8 mt-12">
            <div className="container">
              <div className="grid grid-cols-3 gap-8 mb-8">
                <div>
                  <h3 className="font-bold text-lg mb-4">SwiftShip</h3>
                  <p className="text-gray-400">Your trusted courier service for fast and reliable shipping.</p>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-gray-400">
                    <li><Link href="/track" className="hover:text-white transition">Track</Link></li>
                    <li><Link href="/shipping" className="hover:text-white transition">Ship</Link></li>
                    <li><Link href="#" className="hover:text-white transition">Rates</Link></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-bold mb-4">Contact</h4>
                  <p className="text-gray-400">Email: support@swiftship.com</p>
                  <p className="text-gray-400">Phone: 1-800-SHIP-NOW</p>
                </div>
              </div>
              <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
                <p>&copy; 2024 SwiftShip. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

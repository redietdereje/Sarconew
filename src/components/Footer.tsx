export function Footer() {
  return (
    <footer className="bg-[#4b382a] text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Sarco Premium</h3>
            <p className="text-gray-300 text-sm leading-relaxed">
              Ethiopian-led coffee imports connecting specialty roasters with transparent,
              traceable lots from Ethiopia.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Home</li>
              <li>Shop</li>
              <li>About</li>
              <li>Newsletter</li>
              <li>Contact</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>Portland, Oregon, USA</li>
              <li>info@sarcopremium.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center text-sm text-gray-400">
          <p>&copy; 2025 Sarco Premium Coffee. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

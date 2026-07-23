export function Footer() {
  return (
    <footer className="bg-neutral-dark text-white border-t border-waste/20 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-waste">PlateZero</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Raising awareness about the contrast between food waste and hunger in India.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-solution-light">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/" className="hover:text-waste transition-colors">Home</a></li>
              <li><a href="/calculator" className="hover:text-waste transition-colors">Calculator</a></li>
              <li><a href="/ngos" className="hover:text-waste transition-colors">NGO Feed</a></li>
              <li><a href="/stats" className="hover:text-waste transition-colors">Statistics</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-solution-light">Join Us</h4>
            <p className="text-gray-400 text-sm mb-4">
              Be part of the movement. Help reduce food waste and fight hunger.
            </p>
            <button className="bg-waste hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Get Involved
            </button>
          </div>
        </div>
        <div className="border-t border-waste/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; 2024 PlateZero. Working towards a world with zero plate waste.</p>
        </div>
      </div>
    </footer>
  )
}

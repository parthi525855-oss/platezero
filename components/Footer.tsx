import Link from 'next/link'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-bold text-lg mb-4 text-waste">PlateZero</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Raising awareness about the contrast between food waste and hunger in India.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-solution">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/" className="hover:text-waste transition-colors">Home</a></li>
              <li><a href="/calculator" className="hover:text-waste transition-colors">Calculator</a></li>
              <li><a href="/act" className="hover:text-waste transition-colors">Act Now</a></li>
              <li><a href="/ngos" className="hover:text-waste transition-colors">NGO Feed</a></li>
              <li><a href="/stats" className="hover:text-waste transition-colors">Statistics</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-solution">Join Us</h4>
            <p className="text-muted-foreground text-sm mb-4">
              Be part of the movement. Help reduce food waste and fight hunger.
            </p>
            <Link href="/act" className="inline-block bg-waste hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors">
              Get Involved
            </Link>
          </div>
        </div>
        <div className="border-t border-border pt-8 text-center text-muted-foreground text-sm">
          <p>&copy; 2024 PlateZero. Working towards a world with zero plate waste.</p>
        </div>
      </div>
    </footer>
  )
}

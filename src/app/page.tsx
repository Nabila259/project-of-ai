 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gradient-to-b from-gray-50 to-white text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-pink-600 text-white p-3 rounded-full shadow-lg hover:opacity-90">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-gray-700 text-white p-3 rounded-full shadow-lg hover:opacity-90">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#services" className="bg-pink-500 text-white p-3 rounded-full shadow-lg hover:opacity-90">🖨️</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-pink-600 to-purple-600 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Premium Printing Services 🖨️</h1>
        <p className="text-lg max-w-2xl mb-6">
          High-quality printing for business cards, flyers, posters, books, and much more.
        </p>
        <a
          href="#services"
          className="bg-white text-pink-700 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
        >
          Explore Services
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Printing Services</h2>
          <p className="text-gray-500 mb-12">
            We provide reliable and creative printing solutions tailored to your needs.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-pink-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📇 Business Cards</h3>
              <p>Professional designs to leave a lasting impression.</p>
            </div>
            <div className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📜 Flyers & Posters</h3>
              <p>Eye-catching promotional materials for your brand.</p>
            </div>
            <div className="p-6 bg-pink-50 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">📚 Book Printing</h3>
              <p>High-quality binding and full-color pages for your books.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-gradient-to-r from-pink-100 to-purple-100">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            With years of experience, we bring your ideas to life through quality printing.
            From small to large orders, we handle it all with care.
          </p>
        </div>
      </section>

      {/* Portfolio Showcase */}
      <section id="portfolio" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Portfolio</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-4 bg-pink-50 rounded-lg shadow">🎨 Colorful Posters</div>
            <div className="p-4 bg-gray-50 rounded-lg shadow">📖 Magazines</div>
            <div className="p-4 bg-pink-50 rounded-lg shadow">🗂️ Catalogs</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-pink-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
          <p className="mb-8 text-gray-600">
            Let’s bring your printing ideas to life! 📇🖨️
          </p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">
              📧 Email:{" "}
              <a href="mailto:info@printinghub.com" className="text-pink-600">
                info@printinghub.com
              </a>
            </p>
            <p className="text-lg">
              📱 Phone:{" "}
              <a href="tel:+1234567890" className="text-pink-600">
                +1 234 567 890
              </a>
            </p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input
              type="text"
              placeholder="Your Name"
              className="border border-gray-400 p-3 rounded-lg w-full"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="border border-gray-400 p-3 rounded-lg w-full"
            />
            <textarea
              placeholder="Your Message"
              rows={4}
              className="border border-gray-400 p-3 rounded-lg w-full"
            ></textarea>
            <button
              type="submit"
              className="bg-pink-600 text-white py-3 px-6 rounded-full hover:bg-pink-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Printing Hub. All rights reserved.</p>
        <p>📧 info@printinghub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}

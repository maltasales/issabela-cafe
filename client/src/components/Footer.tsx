import { Facebook, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-foreground text-background">
      {/* Main Footer */}
      <div className="container py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Location */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-4">Location</h4>
            <p className="text-sm leading-relaxed">
              Triq Gerry Zammit<br />
              Gzira GZR 1663<br />
              Malta
            </p>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <p>
                <a
                  href="tel:+35679510059"
                  className="hover:opacity-80 transition-opacity"
                >
                  +356 7951 0059
                </a>
              </p>
              <p>
                <a
                  href="mailto:reservations@isabellasuites.com"
                  className="hover:opacity-80 transition-opacity"
                >
                  reservations@<br />isabellasuites.com
                </a>
              </p>
            </div>
          </div>

          {/* Hours */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-4">Hours</h4>
            <div className="space-y-1 text-sm">
              <p>Mon–Thu: 7am–8pm</p>
              <p>Fri: 8am–8pm</p>
              <p>Sat: 7:30am–7pm</p>
              <p>Sun: 8am–7pm</p>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-widest mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a
                href="https://www.instagram.com/isabellacafemalta?igsh=MTFzODZkdGJ6c3VoYg=="
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.facebook.com/share/1F71K1M8LN/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-background/20">
        <div className="container py-6 text-center text-sm">
          <p>
            © 2025 Isabella Café · Part of{' '}
            <a
              href="https://www.isabellasuites.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity"
            >
              Isabella Suites
            </a>
            · isabellasuites.com
          </p>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/35679510059"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        aria-label="Contact us on WhatsApp"
      >
        <svg
          className="w-6 h-6"
          fill="currentColor"
          viewBox="0 0 24 24"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.67-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.076 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421-7.403h-.004a9.87 9.87 0 00-4.255.949c-1.238.503-2.39 1.242-3.286 2.138-1.604 1.603-2.504 3.756-2.504 6.014 0 1.59.411 3.119 1.191 4.491L2.457 22.5l4.963-1.637c1.282.71 2.729 1.145 4.282 1.145 5.519 0 10-4.481 10-10S17.472 2.5 11.951 2.5c-2.6 0-5.04 1.022-6.88 2.878z" />
        </svg>
      </a>
    </footer>
  );
}

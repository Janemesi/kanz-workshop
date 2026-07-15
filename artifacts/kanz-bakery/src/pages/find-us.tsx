import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, ChevronRight } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

// Fix leaflet default marker icons broken by webpack/vite
delete (L.Icon.Default.prototype as unknown as Record<string, unknown>)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const branches = [
  {
    id: 1,
    name: 'Kanz Westlands',
    neighborhood: 'Westlands',
    address: 'Westlands Road, Westlands, Nairobi',
    phone: '+254 712 345 678',
    email: 'westlands@kanzbakery.com',
    hours: {
      weekday: 'Mon – Sat: 7:00 am – 7:00 pm',
      weekend: 'Sunday: 8:00 am – 5:00 pm',
    },
    lat: -1.2676,
    lng: 36.8119,
    highlight: 'Our flagship location — largest seating, full cake counter, and weekend brunch specials.',
    color: '#C8823A',
  },
  {
    id: 2,
    name: 'Kanz Karen',
    neighborhood: 'Karen',
    address: 'Karen Road, Karen, Nairobi',
    phone: '+254 712 345 679',
    email: 'karen@kanzbakery.com',
    hours: {
      weekday: 'Mon – Sat: 7:30 am – 6:30 pm',
      weekend: 'Sunday: 9:00 am – 4:00 pm',
    },
    lat: -1.3202,
    lng: 36.7073,
    highlight: 'Nestled in a garden setting — our quietest branch, perfect for a slow morning with a good book.',
    color: '#8B5E3C',
  },
  {
    id: 3,
    name: 'Kanz CBD',
    neighborhood: 'Nairobi CBD',
    address: 'Kimathi Street, Nairobi CBD',
    phone: '+254 712 345 680',
    email: 'cbd@kanzbakery.com',
    hours: {
      weekday: 'Mon – Fri: 6:30 am – 6:00 pm',
      weekend: 'Sat: 7:00 am – 4:00 pm',
    },
    lat: -1.2864,
    lng: 36.8172,
    highlight: 'For the morning commuter — grab a croissant and coffee before the day begins.',
    color: '#D4A853',
  },
];

// Custom coloured pin icon
function createPinIcon(color: string, active: boolean) {
  const size = active ? 44 : 36;
  return L.divIcon({
    className: '',
    html: `
      <div style="
        width:${size}px;
        height:${size}px;
        background:${color};
        border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);
        border:3px solid #fff;
        box-shadow:0 2px 8px rgba(0,0,0,0.35);
        transition:all 0.2s ease;
      "></div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size],
    popupAnchor: [0, -size],
  });
}

// Smoothly fly the map to a position when selected branch changes
function MapFlyTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 14, { duration: 1 });
  }, [lat, lng, map]);
  return null;
}

export default function FindUs() {
  const [selected, setSelected] = useState<number>(branches[0].id);
  const activeBranch = branches.find((b) => b.id === selected)!;

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Page hero */}
      <section className="py-16 md:py-20 text-center bg-card border-b border-card-border">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="container mx-auto px-4"
        >
          <p className="text-sm font-semibold text-primary uppercase tracking-widest mb-3">
            Visit Us
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            Find a Kanz Bakery
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-base md:text-lg">
            Three locations across Nairobi, each with the same love and craft — just a little closer to you.
          </p>
        </motion.div>
      </section>

      {/* Branch selector tabs */}
      <section className="container mx-auto px-4 pt-10 pb-2">
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {branches.map((branch, i) => (
            <motion.button
              key={branch.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setSelected(branch.id)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium border transition-all duration-200 ${
                selected === branch.id
                  ? 'bg-primary text-primary-foreground border-primary shadow-md'
                  : 'bg-card text-foreground/70 border-border hover:border-primary/50 hover:text-foreground'
              }`}
            >
              <MapPin size={15} />
              {branch.neighborhood}
            </motion.button>
          ))}
        </div>
      </section>

      {/* Map + detail layout */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">

          {/* Map — takes 3 of 5 columns on desktop */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 rounded-2xl overflow-hidden shadow-lg border border-border"
            style={{ height: 480 }}
          >
            <MapContainer
              center={[-1.286, 36.82]}
              zoom={11}
              style={{ height: '100%', width: '100%' }}
              scrollWheelZoom={false}
              zoomControl={true}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <MapFlyTo lat={activeBranch.lat} lng={activeBranch.lng} />
              {branches.map((branch) => (
                <Marker
                  key={branch.id}
                  position={[branch.lat, branch.lng]}
                  icon={createPinIcon(branch.color, selected === branch.id)}
                  eventHandlers={{ click: () => setSelected(branch.id) }}
                >
                  <Popup>
                    <div className="text-sm" style={{ minWidth: 160 }}>
                      <p className="font-bold text-base mb-1">{branch.name}</p>
                      <p className="text-gray-600">{branch.address}</p>
                      <p className="text-gray-600 mt-1">{branch.phone}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </motion.div>

          {/* Branch detail card — takes 2 of 5 columns */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="bg-card border border-card-border rounded-2xl p-6 shadow-sm"
              >
                {/* Branch name */}
                <div className="flex items-start gap-3 mb-5">
                  <div
                    className="mt-1 p-2 rounded-full shrink-0"
                    style={{ background: activeBranch.color + '22' }}
                  >
                    <MapPin size={18} style={{ color: activeBranch.color }} />
                  </div>
                  <div>
                    <h2 className="text-xl font-serif font-bold text-foreground">
                      {activeBranch.name}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {activeBranch.address}
                    </p>
                  </div>
                </div>

                {/* Highlight */}
                <p
                  className="text-sm italic mb-5 px-4 py-3 rounded-xl leading-relaxed"
                  style={{
                    background: activeBranch.color + '15',
                    color: activeBranch.color,
                    borderLeft: `3px solid ${activeBranch.color}`,
                  }}
                >
                  {activeBranch.highlight}
                </p>

                {/* Hours */}
                <div className="flex gap-3 mb-4">
                  <Clock size={16} className="text-muted-foreground mt-0.5 shrink-0" />
                  <div className="text-sm space-y-1">
                    <p className="font-medium text-foreground">Hours</p>
                    <p className="text-muted-foreground">{activeBranch.hours.weekday}</p>
                    <p className="text-muted-foreground">{activeBranch.hours.weekend}</p>
                  </div>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${activeBranch.phone}`}
                  className="flex gap-3 items-center mb-3 group"
                >
                  <Phone size={16} className="text-muted-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {activeBranch.phone}
                  </span>
                </a>

                {/* Email */}
                <a
                  href={`mailto:${activeBranch.email}`}
                  className="flex gap-3 items-center group"
                >
                  <Mail size={16} className="text-muted-foreground shrink-0" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    {activeBranch.email}
                  </span>
                </a>

                {/* Directions link */}
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${activeBranch.lat},${activeBranch.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-medium border transition-all duration-200 hover:shadow-sm"
                  style={{
                    borderColor: activeBranch.color,
                    color: activeBranch.color,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = activeBranch.color + '15';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                  }}
                >
                  Get Directions
                  <ChevronRight size={15} />
                </a>
              </motion.div>
            </AnimatePresence>

            {/* Other branches quick-switch */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest px-1">
                Other locations
              </p>
              {branches
                .filter((b) => b.id !== selected)
                .map((branch) => (
                  <button
                    key={branch.id}
                    onClick={() => setSelected(branch.id)}
                    className="w-full flex items-center gap-3 bg-card border border-border rounded-xl px-4 py-3 text-left hover:border-primary/40 transition-all duration-200 group"
                  >
                    <MapPin size={14} style={{ color: branch.color }} className="shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foreground truncate">{branch.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{branch.hours.weekday}</p>
                    </div>
                    <ChevronRight
                      size={14}
                      className="text-muted-foreground group-hover:text-foreground transition-colors shrink-0"
                    />
                  </button>
                ))}
            </div>
          </div>
        </div>
      </section>

      {/* All branches at a glance */}
      <section className="container mx-auto px-4 pb-16">
        <h3 className="text-lg font-serif font-semibold text-foreground mb-5 text-center">
          All Branches at a Glance
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {branches.map((branch, i) => (
            <motion.button
              key={branch.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => {
                setSelected(branch.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`text-left p-5 rounded-2xl border transition-all duration-200 hover:shadow-md ${
                selected === branch.id
                  ? 'border-primary shadow-sm'
                  : 'bg-card border-card-border hover:border-primary/30'
              }`}
            >
              <div
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider rounded-full px-3 py-1 mb-3"
                style={{ background: branch.color + '20', color: branch.color }}
              >
                <MapPin size={11} />
                {branch.neighborhood}
              </div>
              <p className="font-serif font-bold text-foreground mb-1">{branch.name}</p>
              <p className="text-sm text-muted-foreground mb-2">{branch.address}</p>
              <p className="text-xs text-muted-foreground">{branch.hours.weekday}</p>
            </motion.button>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}

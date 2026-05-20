import { Link } from "react-router";
import { ArrowRight, Music, Heart, Phone, Mail } from "lucide-react";

export function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <p className="text-[#c8860a] text-sm font-medium tracking-widest uppercase mb-4">Our Story</p>
        <h1 className="font-serif text-4xl md:text-6xl font-bold mb-6">Born From a Love of Music</h1>
        <p className="text-[#a89070] text-lg max-w-2xl mx-auto">
          Kivento was founded in 2026 by a woman whose life was changed forever the night she heard a drummer play.
        </p>
      </div>

      <div className="bg-[#1a1005] border border-[#2a1f0e] rounded-3xl p-8 md:p-12 mb-10">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="text-[#c8860a]" size={24} />
          <h2 className="font-serif text-2xl font-bold">How It All Started</h2>
        </div>
        <div className="text-[#a89070] leading-relaxed space-y-4">
          <p>
            Years ago, she walked into a small venue and heard a band play. The drummer caught her eye — and her heart.
            What started as a chance encounter turned into a lifelong partnership, both in love and in music.
          </p>
          <p>
            Living with a musician means living with music every single day. She learned the language of instruments —
            the weight of a great guitar, the touch of weighted piano keys, the thunder of a well-tuned drum kit.
            She developed a deep appreciation for quality and craftsmanship.
          </p>
          <p>
            In 2026, she turned that passion into Kivento LLC — a place where every customer gets the same care and
            attention she would want when choosing an instrument. Whether you are a beginner picking up your first
            guitar or a seasoned player searching for something special, Kivento is here for you.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl p-6 text-center">
          <Music className="text-[#c8860a] mx-auto mb-3" size={32} />
          <h3 className="font-serif text-xl font-bold mb-2">12+ Instruments</h3>
          <p className="text-[#a89070] text-sm">Handpicked across every category</p>
        </div>
        <div className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl p-6 text-center">
          <Heart className="text-[#c8860a] mx-auto mb-3" size={32} />
          <h3 className="font-serif text-xl font-bold mb-2">Founded With Love</h3>
          <p className="text-[#a89070] text-sm">Every product chosen with passion</p>
        </div>
        <div className="bg-[#1a1005] border border-[#2a1f0e] rounded-2xl p-6 text-center">
          <Phone className="text-[#c8860a] mx-auto mb-3" size={32} />
          <h3 className="font-serif text-xl font-bold mb-2">Real Support</h3>
          <p className="text-[#a89070] text-sm">A real person picks up the phone</p>
        </div>
      </div>

      <div className="bg-[#1a1005] border border-[#2a1f0e] rounded-3xl p-8 md:p-12 mb-10">
        <h2 className="font-serif text-2xl font-bold mb-6">Get In Touch</h2>
        <div className="flex flex-col gap-4">
          <a href="mailto:Kiariak42@gmail.com" className="flex items-center gap-3 text-[#a89070] hover:text-[#c8860a] transition-colors">
            <Mail size={20} className="text-[#c8860a]" />
            Kiariak42@gmail.com
          </a>
          <a href="tel:3363147133" className="flex items-center gap-3 text-[#a89070] hover:text-[#c8860a] transition-colors">
            <Phone size={20} className="text-[#c8860a]" />
            336-314-7133
          </a>
        </div>
      </div>

      <div className="text-center">
        <Link to="/shop" className="bg-[#c8860a] hover:bg-[#b07608] text-white font-semibold px-8 py-4 rounded-full transition-colors inline-flex items-center gap-2">
          Shop Our Instruments <ArrowRight size={18} />
        </Link>
      </div>
    </div>
  );
}

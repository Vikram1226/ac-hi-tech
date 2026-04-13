import Image from "next/image";

export default async function ProductsPage() {
  const fallbackProducts = [
    { id: 1, name: "1.5 Ton Inverter Split AC", brand: "Daikin", category: "Split AC", price: "₹45,999", image: "/images/product-split-ac.png" },
    { id: 2, name: "2 Ton Heavy Duty AC", brand: "Mitsubishi", category: "Split AC", price: "₹55,500", image: "/images/product-heavy-duty.png" },
    { id: 3, name: "4 HP VRV Outdoor Unit", brand: "Daikin", category: "Commercial", price: "Contact for quote", image: "/images/product-vrv.png" },
    { id: 4, name: "Cassette AC 2.5 Ton", brand: "O General", category: "Cassette", price: "₹75,000", image: "/images/product-cassette.png" },
  ];

  return (
    <>
      <section className="bg-slate-100 pt-32 pb-20 text-center border-b border-slate-200">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">HVAC Products</h1>
        <p className="text-slate-600">Explore our range of energy-efficient air conditioners and commercial systems.</p>
      </section>

      <section className="section-padding">
        <div className="container-inner">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {fallbackProducts.map((p) => (
              <div key={p.id} className="bg-white border border-slate-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all group">
                <div className="relative h-48 border-b border-slate-100 overflow-hidden">
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <span className="text-xs font-bold text-primary bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">{p.brand}</span>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{p.name}</h3>
                  <p className="text-slate-500 text-sm mb-4">{p.category}</p>
                  <div className="text-xl font-extrabold text-accent">{p.price}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

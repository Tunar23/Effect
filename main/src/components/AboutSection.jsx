import about from "../assets/aboutImg.jpg";

function AboutSection() {
  return (
    <section className="bg-[#222222]" id="about">
      <div className="container">
        <div className="py-10">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 px-6 md:px-12 py-10">
            <img
              className="w-full rounded-2xl shadow-lg opacity-80 mx-auto max-w-[400px] md:max-w-full"
              src={about}
              alt="About"
            />
            <div className="max-w-[700px] mx-auto text-center md:text-left">
              <h2 className="text-2xl md:text-2xl text-center font-bold mb-4 text-white">
                Haqqımızda
              </h2>
              <p className="text-[15px] md:text-[15px] text-gray-400 leading-relaxed md:leading-[1.8]">
                Şirkət 1998-ci ildən fəaliyyətə başlayıb. "EFFECT ITC" MMC, IT
                xidmət, sistem inteqrasiyası, İT konsaltinq, Aşağı gərginlik,
                zəif axın sistemləri, təhlükəsizlik sistemləri və sənaye
                avtomatikası sahələrində ixtisaslaşmışdır. Şirkət Azərbaycan
                Respublikası ərazisində fəaliyyət göstərir. Texnologiyalar
                sahəsində, istənilən mürəkkəb işləri yerinə yetirən "EFFECT ITC"
                MMC, ən son texnologiyalara əsaslanaraq istənilən mürəkkəblikdə
                mühəndislik həlləri təklif edir.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;

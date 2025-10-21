import { MapPinCheck, Mail, Phone } from "lucide-react";

function ContactSection() {
  return (
    <div className="container py-[55px]" id="contact">
      <h2 className="text-center text-3xl mb-12">Əlaqə</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        <div className="flex flex-col justify-between h-full space-y-6">
          <span className="flex items-start gap-2">
            <MapPinCheck className="mt-1" />
            <a
              className="w-[350px] hover:underline"
              href="https://www.google.com/maps/place/Caspian+Sport+Hotel+and+Plaza/@40.418131,49.9077191,17z/data=!4m8!3m7!1s0x0:0xd2ac86cbe2e95ad!5m2!4m1!1i2!8m2!3d40.4181312!4d49.9099077?shorturl=1"
            >
              Heydər Əliyev prospekti 115, Caspian Sport Plaza, Bina-2 1602,
              Bakı, Azərbaycan, AZ1029
            </a>
          </span>
          <span className="flex items-center gap-2">
            <Mail />
            <a href="mailto:office@effect.az" className="hover:underline">office@effect.az</a>
          </span>
          <span className="flex items-center gap-2">
            <Phone />
            <a href="https://tel:+994124491212" className="hover:underline">+994124491212</a>
          </span>
        </div>
        <div className="flex flex-col justify-between h-full">
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Ad, Soyad"
              className="border p-2 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              className="border p-2 rounded"
            />
            <textarea
              placeholder="Mesajınız"
              className="border p-2 rounded"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
            >
              Göndər
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default ContactSection;

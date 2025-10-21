import { services } from "../constants";

function ServicesSection() {
  return (
    <div className="container mt-[60px]" id="services">
      <h2 className="text-center text-3xl mb-12">Xidmətlərimiz</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((services, index) => (
          <div
            key={index}
            className="bg-neutral-800 p-8 rounded-lg shadow-lg transform hover:-translate-y-2"
          >
            <div className="flex flex-col items-center text-center">
              <div className="h-12 w-12 p-2 mb-2 bg-neutral-900 text-orange-700 flex justify-center items-center rounded-full">
                {services.icon}
              </div>
              <div>
                <h5 className="mt-1  mb-6 text-xl">{services.text}</h5>
                <p className="text-md   text-neutral-500">
                  {services.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ServicesSection;

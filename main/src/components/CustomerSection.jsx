import custom1 from "../assets/custom-01.png";
import custom2 from "../assets/custom-02.png";
import custom3 from "../assets/custom-03.png";
import custom4 from "../assets/custom-04.png";
import custom5 from "../assets/custom-05.png";
import custom6 from "../assets/custom-06.png";

function CustomerSection() {
  return (
    <div className="container py-[55px]" id="customer">
      <h2 className="text-center text-3xl mb-12">Müştərilərimiz</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-[40px] items-center">
        <img className="w-full max-w-[120px] mx-auto object-contain" src={custom1} alt="" />
        <img className="w-full max-w-[120px] mx-auto object-contain" src={custom2} alt="" />
        <img className="w-full max-w-[120px] mx-auto object-contain" src={custom3} alt="" />
        <img className="w-full max-w-[120px] mx-auto object-contain" src={custom4} alt="" />
        <img className="w-full max-w-[120px] mx-auto object-contain" src={custom5} alt="" />
        <img className="w-full max-w-[120px] mx-auto object-contain" src={custom6} alt="" />
      </div>
    </div>
  );
}

export default CustomerSection;

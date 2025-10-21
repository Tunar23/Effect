import { Share2 } from "lucide-react";
import { CloudCog } from "lucide-react";
import { Cctv } from "lucide-react";
import { Cpu } from "lucide-react";
import { Headset } from "lucide-react";
import { Phone } from "lucide-react";


import Project1 from "../assets/project-01.png";
import Project2 from "../assets/project-02.png";
import Project3 from "../assets/project-03.png";
import Project4 from "../assets/project-04.png";
import Project5 from "../assets/project-05.png";
import Project6 from "../assets/project-06.png";


export const navItems = [
  { label: "Ana səhifə", href: "#intro" },
  { label: "Haqqımızda", href: "#about" },
  { label: "Xidmətlər", href: "#services" },
  { label: "Müştərilərimiz", href: "#customer" },
  { label: "Lahiyələr", href: "#projects" },
  { label: "Əlaqə", href: "#contact" },
];

export const services = [
  {
    icon: <Share2 />,
    text: "Şəbəkə və infrastruktur",
    description:
      "Biznesinizin ehtiyaclarına uyğun yüksək performanslı və etibarlı şəbəkə həlləri təqdim edirik.",
  },
  {
    icon: <CloudCog />,
    text: "Server və bulud",
    description:
      "Yüksək mövcudluq və miqyaslana bilən server və bulud xidmətləri ilə işinizi gücləndirin.",
  },
  {
    icon: <Cctv />,
    text: "Təhlükəsizlik və CCTV",
    description:
      "Təhlükəsizlik həllərimizlə məlumatlarınızı və infrastrukturunuzu qoruyun.",
  },
  {
    icon: <Cpu />,
    text: "İT dəstək və outsourcing",
    description:
      "Bizim ixtisaslaşmış komandamız, müştərilərimizin texniki tələblərinə uyğun çevik və effektiv İT dəstək xidmətləri təqdim edir.",
  },
  {
    icon: <Headset />,
    text: "Layihələndirmə və konsultasiya",
    description:
      "Peşəkar konsultasiya və layihələndirmə xidmətləri ilə İT strategiyanızı optimallaşdırın.",
  },
  {
    icon: <Phone />,
    text: "İP telefoniya",
    description:
      "Müasir İP telefoniya həlləri ilə ünsiyyətinizi asanlaşdırın və səmərəliliyi artırın.",
  },
];
export const projectItem = [
  {
    image: Project1,
    description: "Bakı Ağ şəhər"
  },
  {
    image: Project2,
    description: "AZFEN"
  },
  {
    image: Project3,
    description: "Ceyranbatan"
  },
  {
    image: Project4,
    description: "Şamaxı"
  },
  {
    image: Project5,
    description: "Sea Breeze"
  },
  {
    image: Project6,
    description: "Pirallahı"
  },
]

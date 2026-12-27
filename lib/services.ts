export type Service = {
  id: string;
  icon: string;
  bn: string;
  en: string;
  color: string;
};

const RED = "border-red-200 bg-red-50 hover:bg-red-100";
const BLUE = "border-blue-200 bg-blue-50 hover:bg-blue-100";
const GREEN = "border-green-200 bg-green-50 hover:bg-green-100";
const ORANGE = "border-orange-200 bg-orange-50 hover:bg-orange-100";
const PURPLE = "border-purple-200 bg-purple-50 hover:bg-purple-100";

export const services: Service[] = [
  { id: "ambulance", icon: "🚑", bn: "অ্যাম্বুলেন্স", en: "Ambulance", color: RED },
  { id: "blood", icon: "🩸", bn: "রক্ত খুঁজুন", en: "Find blood", color: RED },
  { id: "fire", icon: "🚒", bn: "ফায়ার সার্ভিস ১০২", en: "Fire service 102", color: RED },
  { id: "police", icon: "👮", bn: "পুলিশ ৯৯৯", en: "Police 999", color: RED },
  { id: "child", icon: "🧒", bn: "শিশু সহায়তা ১০৯৮", en: "Child helpline 1098", color: RED },
  { id: "women", icon: "👩", bn: "নারী হেল্পলাইন ১০৯", en: "Women helpline 109", color: PURPLE },
  { id: "lost", icon: "🔍", bn: "হারানো জিনিস", en: "Lost items", color: ORANGE },
  { id: "food", icon: "🍚", bn: "খাবার সহায়তা", en: "Food help", color: BLUE },
  { id: "clothes", icon: "👕", bn: "পোশাক সহায়তা", en: "Clothing help", color: BLUE },
  { id: "shelter", icon: "🏠", bn: "আশ্রয়", en: "Shelter", color: BLUE },
  { id: "elderly", icon: "🧓", bn: "বয়স্ক সেবা", en: "Elderly care", color: GREEN },
  { id: "volunteer", icon: "🤝", bn: "স্বেচ্ছাসেবক", en: "Volunteers", color: BLUE },
  { id: "health", icon: "🩺", bn: "স্বাস্থ্য তথ্য", en: "Health info", color: GREEN },
];
export type MoreHelpItem = {
  id: string;
  title: { bn: string; en: string };
};

export const moreHelpItems: MoreHelpItem[] = [
  { id: "medical", title: { bn: "চিকিৎসা সহায়তা", en: "Medical Help" } },
  { id: "education", title: { bn: "শিক্ষা সহায়তা", en: "Education Help" } },
  { id: "shelter", title: { bn: "বাসস্থান সহায়তা", en: "Shelter Help" } },
  { id: "legal", title: { bn: "আইনি পরামর্শ", en: "Legal Advice" } },
  { id: "food", title: { bn: "খাবার ও পোশাক", en: "Food & Clothing" } },
  { id: "disability", title: { bn: "প্রতিবন্ধী সহায়তা", en: "Disability Support" } },
  { id: "health-mental", title: { bn: "স্বাস্থ্য ও মানসিক সহায়তা", en: "Health & Mental Support" } },
  { id: "water", title: { bn: "বিশুদ্ধ পানি সহায়তা", en: "Clean Water Support" } },
  { id: "disaster", title: { bn: "দুর্যোগ সহায়তা", en: "Disaster Relief" } },
  { id: "volunteer", title: { bn: "স্বেচ্ছাসেবক দল", en: "Volunteer Groups" } },
];
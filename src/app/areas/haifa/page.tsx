import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "חשמלאי בחיפה",
  description:
    "חשמלאי ראשי והנדסאי חשמל בחיפה. איתור תקלות, תאורה, שקעים, פחת ועבודות חשמל לבית ולעסק.",
};

export default function HaifaPage() {
  return (
    <AreaPage
      title="חשמלאי בחיפה"
      intro="משה לוי חשמל מעניק שירותי חשמל לבתים ולעסקים בחיפה ובסביבה, בעיקר בשעות אחר הצהריים והערב."
      details="ניתן לפנות עבור איתור תקלות, טיפול בפחת שקופץ, החלפת שקעים ומפסקים, התקנת גופי תאורה, עבודות קטנות בלוחות חשמל ובדיקות חשמל."
      availability="הגעה בחיפה מתבצעת בתיאום מראש ובהתאם לזמינות באותו יום."
    />
  );
}
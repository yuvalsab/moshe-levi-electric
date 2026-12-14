import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "חשמלאי בקריות",
  description:
    "חשמלאי ראשי והנדסאי חשמל בקריות. שירות בקריית אתא, קריית ביאליק, קריית מוצקין וקריית ים.",
};

export default function KrayotPage() {
  return (
    <AreaPage
      title="חשמלאי בקריות"
      intro="משה לוי חשמל מעניק שירותי חשמל לבית ולעסק באזור הקריות, כולל קריית אתא, קריית ביאליק, קריית מוצקין וקריית ים."
      details="השירות כולל איתור תקלות וקצרים, טיפול בפחת שקופץ, שקעים ומפסקים, התקנת גופי תאורה, שעוני שבת ועבודות חשמל נוספות בהתאם לצורך."
      availability="השירות ניתן בעיקר בשעות אחר הצהריים והערב ובתיאום מראש."
    />
  );
}
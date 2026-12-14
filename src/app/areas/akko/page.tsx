import type { Metadata } from "next";
import AreaPage from "@/components/AreaPage";

export const metadata: Metadata = {
  title: "חשמלאי בעכו",
  description:
    "חשמלאי ראשי והנדסאי חשמל בעכו. שירותי חשמל לבית ולעסק בשעות אחר הצהריים והערב.",
};

export default function AkkoPage() {
  return (
    <AreaPage
      title="חשמלאי בעכו"
      intro="משה לוי חשמל נותן שירות בעכו ובסביבה עבור עבודות חשמל קטנות, תקלות ותחזוקה לבית ולעסק."
      details="השירות כולל איתור תקלות וקצרים, פחת שקופץ, שקעים ומפסקים, גופי תאורה, שעוני שבת ועבודות בלוחות חשמל."
      availability="השירות בעכו ניתן בתיאום מראש ובהתאם לימי העבודה והזמינות באזור."
    />
  );
}
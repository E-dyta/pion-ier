import Subpage from "@/components/Subpage";
import { getDictionary } from "@/i18n";
import { subpageMetadata } from "@/lib/site";

const t = getDictionary("en");
export const metadata = subpageMetadata(t, "cooperation");

export default function Page() {
  return <Subpage t={t} content={t.subpages.cooperation} />;
}

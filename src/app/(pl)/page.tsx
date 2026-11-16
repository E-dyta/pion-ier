import HomePage from "@/components/HomePage";
import { getDictionary } from "@/i18n";

export default function Home() {
  return <HomePage t={getDictionary("pl")} />;
}

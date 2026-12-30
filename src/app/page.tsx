import { redirect } from "next/navigation";

// Redirect landing page to /coming-soon until Project Officer finalizes page content.
export default function HomePage() {
  redirect("/coming-soon");
}

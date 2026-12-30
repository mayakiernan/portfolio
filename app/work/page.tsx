import SiteHeader from "@/components/shared/SiteHeader";
import SiteFooter from "@/components/shared/SiteFooter";
import Gallery from "@/components/projects/Gallery";

export const metadata = { title: "Work" };

export default function WorkPage() {
  return <>
    <SiteHeader />
    <main><Gallery standalone /></main>
    <SiteFooter />
  </>;
}

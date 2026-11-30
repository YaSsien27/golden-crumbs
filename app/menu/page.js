import MenuBrowser from "@/components/menu/MenuBrowser";

export const metadata = {
  title: "Menu | Golden Crumbs",
};

export default function MenuPage() {
  return (
    <>
      {/* Hidden heading: screen readers still announce the page, but nothing shows on screen */}
      <h1 className="sr-only">Menu</h1>
      {/* Full width: the stage fills the screen under the header, edge to edge */}
      <MenuBrowser />
    </>
  );
}

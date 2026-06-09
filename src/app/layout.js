import "./globals.css";
import Cursor from "@/components/Cursor";

export const metadata = {
  title: "West Elinor | Professional Services",
  description: "West Elinor accelerates your business productivity and profitability with digital solutions.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Cursor />
        {children}
      </body>
    </html>
  );
}

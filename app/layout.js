import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css"; 
import "bootstrap-material-design/dist/css/bootstrap-material-design.min.css"; 
import Topvar from "./components/Topvar";

export const metadata = {
  title: "Vishal App",
  description: "",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Topvar />
        {children}
      </body>
    </html>
  );
}

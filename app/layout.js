
//import { HeroUIProvider } from "@heroui/react";
//import "./globals.css";
//import Navbar from "./layouts/navbar";
//import Footer from "./layouts/footer";

export const metadata = {
  title: "OptivizL - Your Vision Our Solution",
  description: "Modern web application with HeroUI",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50">
    
          
          <main className="min-h-screen">
            {children}
          </main>
      
        
      </body>
    </html>
  );
}
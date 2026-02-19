import React from "react";
import Navbar from "../shared/Navbar";
import Footer from "../shared/Footer";
import { Outlet, ScrollRestoration } from "react-router";

export default function MainLayouts() {
  return (
    <div className="bg-secondary">
        <ScrollRestoration />
      {/* Navbar */}
      <div className="sticky top-0 z-20">
        <Navbar />
      </div>

      {/* main content */}
      <main>
       <Outlet/>
      </main>

      <Footer/>
    </div>
  );
}

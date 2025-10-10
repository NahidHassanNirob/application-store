import { Facebook, Github, Instagram } from "lucide-react";
import React from "react";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal -space-y-5 footer-center bg-base-200 text-base-content rounded p-10">
      <nav className="grid grid-flow-col gap-4">
        <Link to="/home" className="link link-hover">
          Home
        </Link>
        <Link to="/apps" className="link link-hover">
          Apps
        </Link>
        <Link to="/installation" className="link link-hover">
          installation
        </Link>
      </nav>
      <nav>
        <div className="grid grid-flow-col gap-4">
          <a href="https://github.com/NahidHassanNirob">
            <Github />
          </a>
          <a href="https://www.instagram.com/nahid_h_nirob_/">
            <Instagram />
          </a>
          <a href="https://www.facebook.com/7mv4zxsmb3">
            <Facebook />
          </a>
        </div>
      </nav>
      <aside>
        <p>
          Copyright © {new Date().getFullYear()} - All right reserved ||{" "}
          <span className="font-semibold">Nahid Hassan Nirob</span>
        </p>
      </aside>
    </footer>
  );
};

export default Footer;


const Footer = () => {
  return (
    <footer className="w-full backdrop-blur-lg text-white mt-10 flex items-center border-t border-neutral-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {/* Copyright */}
          <p className="text-gray-300">
            © {new Date().getFullYear()} PaperWallet by Ayush Jangid. <span className="text-yellow-500">All rights reserved</span>.
          </p>
      </div>
    </footer>
  );
};

export default Footer;

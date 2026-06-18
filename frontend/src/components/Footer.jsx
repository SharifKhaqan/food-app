function Footer() {
  return (
    <footer className="w-full bg-white px-8 py-10">

      {/* TOP SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center">

        {/* Left */}
        <h2 className="text-3xl font-bold">
          Sharif
        </h2>

        {/* Right */}
        <div className="text-right mt-4 md:mt-0">
          <p>© 2025 Food. All Rights Reserved.</p>
          <p>Open: 04:00 PM - 02:00 PM</p>
        </div>

      </div>


      {/* BORDER */}
      <div className="border-t-4 border-black my-6"></div>


      {/* BOTTOM SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-center text-sm">

        {/* Left */}
        <p>
          © 2025 Food. Developed by Sharif
        </p>

        {/* Right */}
        <p className="mt-2 md:mt-0">
          © 2025 Food. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
}

export default Footer;
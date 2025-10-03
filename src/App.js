import React, { useState } from "react";

export default function ScanLandingPage() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    const formData = new FormData(e.target);

    try {
      const res = await fetch("http://localhost:5000/upload", { // replace with your backend API URL
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      setResult(data.message || "Processing complete!");
    } catch (err) {
      setResult("Error processing the scan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* HEADER */}
      <header className="bg-white shadow-md">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-xl font-bold text-blue-600">FuTuuri</h1>
          <nav className="space-x-6 text-gray-600 font-medium">
            <a href="#upload" className="hover:text-blue-600 transition-colors">Upload</a>
            <a href="#about" className="hover:text-blue-600 transition-colors">About</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Contact</a>
          </nav>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-400 text-white text-center py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-bold mb-4">Upload & Process Your Scan</h2>
          <p className="text-lg max-w-xl mx-auto">
            Quickly upload scanned images or PDFs and let our system extract useful information in seconds.
          </p>
        </div>
      </section>

      {/* UPLOAD SECTION */}
      <section id="upload" className="container mx-auto px-6 py-12">
        <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-2xl max-w-lg mx-auto border-2 border-blue-200 hover:shadow-blue-400 transition duration-300 transform hover:-translate-y-1">
          <h3 className="text-2xl font-bold text-center mb-6 text-gray-800">
            Upload Your Scan
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col items-center">
              <input
                type="file"
                name="scan"
                accept="image/*,.pdf"
                required
                className="block w-full text-sm text-gray-700 border border-gray-300 rounded-lg cursor-pointer focus:outline-none p-3 bg-white hover:bg-gray-100 transition duration-200"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl shadow-md hover:shadow-lg transition transform hover:scale-105 disabled:opacity-50"
            >
              {loading ? "Processing..." : "Upload & Process"}
            </button>
          </form>

          {/* Results */}
          {result && (
            <div className="mt-6 bg-blue-50 p-4 rounded-xl border border-blue-200">
              <h2 className="text-lg font-semibold mb-2 text-gray-800">Results</h2>
              <p className="text-gray-700">{result}</p>
            </div>
          )}
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="container mx-auto px-6 py-12">
  <div className="bg-gradient-to-br from-white to-gray-50 p-8 rounded-3xl shadow-2xl max-w-3xl mx-auto border-2 border-blue-200 hover:shadow-blue-400 transition duration-300 transform hover:-translate-y-1">
    <h3 className="text-2xl font-bold mb-4 text-gray-800 text-center">
      About FuTuuri
    </h3>
    <p className="max-w-2xl mx-auto text-gray-600 text-center">
      FuTuuri is a simple tool that helps you quickly upload and analyze your scanned documents.
      Whether it’s receipts, handwritten notes, or official documents, our system makes processing
      fast, accurate, and effortless. We are committed to providing a seamless experience for
      everyone looking to extract valuable information from their scans.
    </p>
  </div>
</section>


      {/* FOOTER */}
      <footer className="bg-blue-600 text-white py-6 mt-12">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} ScanPro. All rights reserved.</p>
          <div className="space-x-4 mt-4 md:mt-0">
            <a href="#privacy" className="hover:underline">Privacy Policy</a>
            <a href="#terms" className="hover:underline">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

import React, { useState } from "react";
import { FaAnglesLeft } from "react-icons/fa6";
import { FaAngleDoubleRight } from "react-icons/fa";

const PunchInPagination = ({
  currentPage,
  punchData,
  rowsPerPage,
  setCurrentPage,
}) => {
  const totalPages = Math.ceil(punchData.length / rowsPerPage);
  const [jumpPage, setJumpPage] = useState("");

  const getPageNumbers = () => {
    const pages = [];

    if (totalPages <= 6) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, 5, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 4,
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages;
  };

  const handleJumpToPage = (e) => {
    if (e.key === "Enter") {
      const page = parseInt(jumpPage);
      if (!isNaN(page) && page >= 1 && page <= totalPages) {
        setCurrentPage(page);
        setJumpPage("");
      }
    }
  };

  const pageNumbers = getPageNumbers();

  return (
    <div className="mt-6 flex flex-wrap justify-center items-center gap-2 text-sm">
      {/* Previous Page */}
      <button
        onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
        disabled={currentPage === 1}
        className={`w-9 h-9 flex items-center justify-center rounded-full border shadow-sm transition font-medium ${
          currentPage === 1
            ? "bg-gray-200 cursor-not-allowed text-gray-400"
            : "bg-white hover:bg-gray-100"
        }`}
      >
        <FaAnglesLeft />
      </button>

      {/* Page Numbers */}
      {pageNumbers.map((page, index) =>
        page === "..." ? (
          <span
            key={`ellipsis-${index}`}
            className="w-9 h-9 flex items-center justify-center text-gray-500"
          >
            ...
          </span>
        ) : (
          <button
            key={page}
            onClick={() => setCurrentPage(page)}
            className={`w-9 h-9 rounded-full border shadow-sm transition font-medium ${
              currentPage === page
                ? "bg-primary text-white"
                : "bg-white hover:bg-gray-100"
            }`}
          >
            {page}
          </button>
        )
      )}

      {/* Next Page */}
      <button
        onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
        disabled={currentPage === totalPages}
        className={`w-9 h-9 flex items-center justify-center rounded-full border shadow-sm transition font-medium ${
          currentPage === totalPages
            ? "bg-gray-200 cursor-not-allowed text-gray-400"
            : "bg-white hover:bg-gray-100"
        }`}
      >
        <FaAngleDoubleRight />
      </button>

      {/* Jump to Page Input */}
      <div className="flex items-center gap-1 ml-4">
        <span className="text-gray-600">Go to:</span>
        <input
          // type="number"
          min="1"
          max={totalPages}
          value={jumpPage}
          onChange={(e) => setJumpPage(e.target.value)}
          onKeyDown={handleJumpToPage}
          placeholder="Page"
          className="w-16 h-9 px-2 border border-gray-300 rounded-md text-center text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
      </div>
    </div>
  );
};

export default PunchInPagination;

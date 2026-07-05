import React from "react";

function Pagination({ totalPages, currPage, setCurrPage }) {
    function renderBtn() {
        const btns = [];

        for (let i = 1; i <= totalPages; i++) {
            btns.push(
                <button
                    key={i}
                    onClick={() => setCurrPage(i)}
                    className={`px-4 py-2 rounded-lg font-bold text-white ${i === currPage ? "bg-blue-600" : "bg-blue-400"
                        }`}
                >
                    {i}
                </button>
            );
        }

        return btns;
    }

    return (
        <div className="flex items-center gap-3">
            <button
                disabled={currPage === 1}
                onClick={() =>
                    setCurrPage((prev) => Math.max(prev - 1, 1))
                }
                className="bg-blue-400 text-white disabled:opacity-50 px-4 py-2 rounded-lg font-bold"
            >
                ⏮️ Prev
            </button>

            {renderBtn()}

            <button
                disabled={currPage === totalPages}
                onClick={() =>
                    setCurrPage((prev) => Math.min(prev + 1, totalPages))
                }
                className="bg-blue-400 text-white disabled:opacity-50 px-4 py-2 rounded-lg font-bold"
            >
                Next ⏭️
            </button>
        </div>
    );
}

export default Pagination;
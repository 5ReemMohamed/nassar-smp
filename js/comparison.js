
document.addEventListener("DOMContentLoaded", () => {

    const tableRows = document.querySelectorAll(
        ".comparison-table tbody tr"
    );

    tableRows.forEach(row => {

        row.addEventListener("mouseenter", () => {
            row.classList.add("row-active");
        });

        row.addEventListener("mouseleave", () => {
            row.classList.remove("row-active");
        });

    });



});

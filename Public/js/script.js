document.getElementById("loadBtn").addEventListener("click", loadData);

async function loadData() {
    try {
        const response = await fetch("/api/items");
        const data = await response.json();

        const output = document.getElementById("output");
        output.innerHTML = ""; // Clear old content

        data.forEach(item => {
            const div = document.createElement("div");
            div.classList.add("item-box");
            div.innerHTML = `
                <h3>${item.name}</h3>
                <p>Category: ${item.category}</p>
                <p>Price: $${item.price}</p>
                <hr>
            `;
            output.appendChild(div);
        });

    } catch (error) {
        console.log("Error fetching data:", error);
    }
}

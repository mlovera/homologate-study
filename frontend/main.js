const button = document.querySelector("#btn");

button.addEventListener('click', async e => {
    e.preventDefault();
    let input = document.querySelector("#input").value;
    const result = document.querySelector("#result");
    result.innerHTML = "...loading";
    if (!input) 
        return;
    try {

        // Avoid 404 error if / is present
        input = input.replace('/',' ')

        const response = await fetch(`http://localhost:3000/homologate-study/${input}`);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(`${response.status}: ${response.statusText}`);
        }

        result.innerHTML = `
        <p><b>Coverage:</b> <span class="coverage" onclick="copyToClipboard('${data.coverage}')">${data.coverage}.</span></p>
        <p><b>Reasoning:</b> ${data.reasoning}</p>
        `
    }
    catch (error) {
        // Show the error in an alert
        alert(`Error: ${error.message}`);
        console.error("Fetch error:", error);

        // Clear the loading message
        result.innerHTML = "An error occurred. Please try again.";
    }
})
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        console.log(`Text: '${text}' copied to clipboard!`);
    }).catch(err => {
        console.error("Failed to copy text: ", err);
    });
}
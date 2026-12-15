const binærKalkInput = document.getElementById("Binærkalk-Input")
const binærKalkOutput = document.getElementById("Binærkalk-Output")

function Binærkalkulator(value) {
    const text = parseInt(value, 10)
    const output = []

    if (Number.isNaN(Number(value))) {
        return "Ugyldig tall"
    }



    return text
}

binærKalkInput.addEventListener("input", () => {
    const text = binærKalkInput.value.trim();
    binærKalkOutput.textContent = text === "" ? "" : Binærkalkulator(text)
});
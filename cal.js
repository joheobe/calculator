const display = document.getElementById("display")
function appendValue(value) { display.value += value }
function clearDisplay() { display.value = "" }
function deleteLast() { display.value = display.value.slice(0, -1) }
function calculate() {
    try {
        let jaden = display.value
        jaden = jaden.replace(/%/g, "/100")
        display.value = eval(jaden )
    }
    catch {display.value="erro"}
}

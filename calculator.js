
function calculate() {
    let table = document.getElementById('ingredients');
    let howMany = document.getElementById('how_many').value;
    let paragraphs = table.querySelectorAll('p');
    paragraphs.forEach(p => {
       let value = parseFloat(p.dataset.base || p.textContent);
       if (!isNaN(value)) {
        if (!p.dataset.base) {
            p.dataset.base = value;
        }
        let newValue = value * howMany;
        p.textContent = newValue;
       }
    })  
}
const config = JSON.parse(localStorage.getItem("configClima")) || {};

function salvarConfig(chave, valor) {
    const config = JSON.parse(localStorage.getItem("configClima")) || {};
    config[chave] = valor;
    localStorage.setItem("configClima", JSON.stringify(config));
}

//  LOCALSTORAGE (CONFIGURAÇÕES)
export default function carregarConfig(config) {
    if (config.unidade) {
        let unidade = config.unidade;
        toggleTempDiv.classList.toggle("active", unidade === "F");
        labelTemp.textContent = unidade === "F" ? "°F" : "°C";
    }
    if (config.ultimaCidade) {
        document.getElementById("cidade").value = config.ultimaCidade;
    }
}


// export function setupCounter(element) {
//   let counter = 0
//   const setCounter = (count) => {
//     counter = count
//     element.innerHTML = `Count is ${counter}`
//   }
//   element.addEventListener('click', () => setCounter(counter + 1))
//   setCounter(0)
// }

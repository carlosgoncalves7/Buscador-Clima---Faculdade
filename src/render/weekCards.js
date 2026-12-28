export function WeekCards(prev) {
    const icones = {
        0: "sol.svg",
        1: "nuvem.svg",
        2: "nuvem.svg",
        3: "nuvem.svg",
        45: "nuvem.svg",
        51: "chuva.svg",
        61: "chuva.svg",
        80: "chuva.svg",
        95: "trovoada.svg",
        71: "neve.svg"
    };
    
    //const div = document.createElement("div")
    //div.setAttribute("class", "box-dias")
    const dias =  ["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"]
    const meses = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
    return `<div class="card-day">
        <span class="dia">${dias[prev.data?.indice]}</span>
        <img class="img" src="src/assets/week-icon/${icones[prev.weathercode]}"></img>
        <span class="graus">${prev.temperatura_max}°C</span>
        <span class="graus min">${prev.temperatura_min}°C</span>
        </div>`
    //weekContent.appendChild(div)
}
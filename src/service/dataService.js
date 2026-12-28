export function estruturarDadosCidadeAtual(current, unidade, cidade) {
    return {
        city: {
            name: cidade?.name ?? "Cidade desconhecida",
            uf: cidade?.admin1 ?? "",
            country: {
                name: cidade?.country ?? "",
                code: cidade?.country_code ?? 0
            }
        },
        details: [
            {
                value: current?.precipitation ?? 0,
                units: unidade?.precipitation ?? "mm",
                name: "Precipitação"
            },
            {
                value: current?.rain ?? 0,
                units: unidade?.rain ?? "mm",
                name: "Chuva"
            },
            {
                value: current?.relative_humidity_2m ?? 0,
                units: unidade?.relative_humidity_2m ?? "%",
                name: "Umidade"
            },
            {
                value: current?.wind_speed_10m ?? 0,
                units: unidade?.wind_speed_10m ?? "km/h",
                name: "Vento"
            },
        ],
        temperature: {
            value: Math.round(current?.temperature_2m) ?? 0,
            units: Math.round(unidade?.temperature_2m) ?? "°C",
            apparent: Math.round(current?.apparent_temperature) ?? 0,
            name: "Temperatura"
        },
        time: {
            value: current?.time ?? new Date(),
            units: unidade?.time ?? "",
        },
        weathercode: current?.weathercode ?? ""
    }
}

const DATA_ATUAL = new Date();
DATA_ATUAL.setHours(0,0,0,0)
// Transforma a estrutura de objeto dos valores diarios do clima
export function estruturarDadosDiarios(daily) {
    return daily.time.map((day, index) => {
                let dataObj = new Date(`${daily.time[index]}T00:00:00`)
                // if(data_day > DATA_ATUAL) 
                return {
                    dataObj,
                    data: {
                        indice: dataObj.getDay(),
                        dia: dataObj.getDate(),
                        mes: dataObj.getMonth(),
                        ano: dataObj.getFullYear()
                    } ?? [],
                    duracao_luz_do_dia: daily.daylight_duration[index] ?? 0,
                    nascer_do_sol: daily.sunrise[index] ?? "",
                    por_do_sol: daily.sunset[index] ?? "",
                    temperatura_max: Math.round(daily.temperature_2m_max[index]) ?? 0,
                    temperatura_min: Math.round(daily.temperature_2m_min[index]) ?? 0,
                    indice_uv_max: daily.uv_index_max[index] ?? 0,
                    weathercode: daily.weathercode[index] ?? 0
                }
            }).filter(dia => dia.dataObj > DATA_ATUAL).map(({dataObj,...resto})=> resto)
}
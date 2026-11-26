import dayjs from "dayjs"

import {scheduleNew} from "../../services/schedule-new.js"
import {schedulesDays} from "../schedules/load.js"

const form = document.querySelector("form")
const clientName = document.getElementById("client")
const selectedDate = document.getElementById("date")

//data atual para o input

const inputToday = dayjs(new Date()).format("YYYY-MM-DD")

//carrega a data atual

selectedDate.value = inputToday

//define a data minima como a atual

selectedDate.min = inputToday

form.onsubmit = async(event) => {
    //previne o recarregamento da pagina
    event.preventDefault()

    try {
        //recuperando o nome do cliente
        const name = clientName.value.trim()

        if(!name){
            return alert("Informe o nome")
        }

        //recupera o horario selecionado
        const hourSelected = document.querySelector(".hour-selected")

        if(!hourSelected){
            return alert("Selecione um horario disponivel")
        }

        //recupera somente a hora
        const [hour] = hourSelected.innerText.split(":")

        //insere a hora na data
        const when = dayjs(selectedDate.value).add(hour, "hour")

        //gera um id
        const id = new Date().getTime()

        //faz o agendamento
        await scheduleNew({
            id,
            name,
            when,
        })

        //recarrega o agendamento
        await schedulesDays()

        //limpa no input de nome
        clientName.value = ""
    } catch (error) {
        alert("Não foi possivvel concluir o agendamento")
    }

}
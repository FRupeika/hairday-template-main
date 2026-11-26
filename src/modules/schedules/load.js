import { scheduleFetcjByDay } from "../../services/schedule-fetch-by-day.js";
import { schedulesShow } from "../schedules/show.js";
import { hoursLoad } from "../form/hours-load.js";

const selectedDate = document.getElementById("date")

export async function schedulesDays() {
    //obtem a data do input

    const date = selectedDate.value

    //busca na API os agendamentos
    const dailySchedules = await scheduleFetcjByDay({date})
    
    //exibe os agendamentos
    schedulesShow({dailySchedules})

    //renderiza as horas disponiveis
    hoursLoad({date, dailySchedules})
}

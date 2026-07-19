import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc);

export const now = dayjs();

export const newDate = (date: string) => {
    return dayjs(date).local().format('YYYY-MM-DD')
}

export const newDateTime = (date: string) => {
    return dayjs(date).local().format('YYYY-MM-DD HH:mm:ss')
}

export const newUtcDate = (date: string) => {
    return dayjs(date).utc().format('YYYY-MM-DD HH:mm:ss')
}

export const formatHour = (date: string) => {
    return dayjs(date).local().format('HH:mm')
}

import dayjs from "dayjs";

// Solo aplica a ajustes de checada. Nomina cierra los martes: el lunes aun se puede
// ajustar la semana anterior; del martes en adelante solo la semana en curso.
export const earliestAllowedDate = () => {
    const today = dayjs().startOf("day");
    const offset = (today.day() + 6) % 7;
    const monday = today.subtract(offset, "day");
    return offset === 0 ? monday.subtract(7, "day") : monday;
};

export const disabledBeforeCutoff = (current) =>
    !!current && current.isBefore(earliestAllowedDate(), "day");

// Vacaciones y permisos: sin restriccion de fecha de inicio.
export const disabledBeforeDate = (limit, inclusive = true) => (current) => {
    if (!current) return false;
    if (!limit) return false;
    const base = dayjs(limit);
    return inclusive ? current.isBefore(base, "day") : !current.isAfter(base, "day");
};

export const disabledFutureAndCutoff = (current) =>
    !!current && (disabledBeforeCutoff(current) || current.isAfter(dayjs(), "day"));

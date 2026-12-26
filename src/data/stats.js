import { courses } from "./courses";
import { strategies } from "./resources";

export const Stats = [
    {value: 5, suffix: "+", label: "Years trading"},
    {value: strategies.length, suffix: "", label: "Free strategies"},
    {value: courses[0].lessons.length, suffix: "", label: "Course lessons"}
]
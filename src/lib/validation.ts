import {z} from "zod"

export const salarySchema = z.object({
    company: z.string().min(1),
    role: z.string().min(1),

    level: z.enum([
        "L3",
        "L4",
        "L5",
        "L6",
        "L7",
        "L8"
    ]),

    location: z.string().min(1),
    experienceYears: z.number().min(0),
    baseSalary: z.number().min(0),
    bonus: z.number().min(0).optional(),
    stock: z.number().min(0).optional(),
    confidenceScore: z.number().min(0).max(1),
});
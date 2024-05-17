import client from "../../db/prisma";
import {updateProjectWeek,createProjectWeek, projectWeekValidator} from "./projectWeek.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

const create = async (
    input: z.infer<typeof projectWeekValidator.createProjectWeek>
) => {
    const week = 2 //specifying week int here cant fiugre how to get work in validator sees int as nan 
    return await client.projectWeek.create({
        data: {
            ...input,
            week
        },
    });
};

const get = async (unique: Prisma.ProjectWeekWhereUniqueInput) =>  {
    return await client.projectWeek.findUnique({
        where: unique,
    })
}

const projectWeekService = {
    create,
    get
};

export default projectWeekService;
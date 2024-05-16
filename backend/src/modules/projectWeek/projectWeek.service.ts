import client from "../../db/prisma";
import {createProjectWeek} from "./projectWeek.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

const create = async (
    input: z.infer<typeof createProjectWeek>
) => {
    return await client.projectWeek.create({
        data: {
            ...input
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
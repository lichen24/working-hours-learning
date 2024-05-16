import client from "../../db/prisma";
import {createProjectWeek} from "./projectWeek.validator";
import { z } from "zod";
import { Prisma } from "@prisma/client";

/*
export async function createProjectWeek(
    isIntern: boolean,
    week: number,
    adminsComment: string,
    courseId: bigint,
    userId: bigint,
    projectId: bigint

) {

    await client.projectWeek.create({
        data: {
            isIntern,
            week,
            adminsComment: "add comment",
            courseId,
            userId,
            projectId
        },
    });
}
*/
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
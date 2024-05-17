import client from "../../../db/prisma";
import { createProjectWork } from "./projectWork.validator";
import { z } from "zod"
import { Prisma } from "@prisma/client";
import { updateProjectWeek } from "../projectWeek.validator";
import { projectWeekValidator } from "../projectWeek.validator";

const create = async (
    input: z.infer<typeof createProjectWork>
) => {
    return await client.projectWork.create({
        data: {
            ...input
        },
    });
};


const projectWorkService = {
    create,
};

export default projectWorkService;
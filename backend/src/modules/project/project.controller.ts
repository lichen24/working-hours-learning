import { $Enums } from "@prisma/client"
import { Request, Response } from "express"
import { StatusCodes } from "http-status-codes"
import { z } from "zod"
import { projectService } from "./project.service"
import { projectValidator } from "./project.validator"
import { projectUtils } from "./response-utils/project.utils"
import { userProjectsUtils } from "./response-utils/userProjects.utils"

const getAllProjects = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof projectValidator.getPaginatedProjectsValidator
  >["query"]

  const response = await projectService.getAllProjects<
    typeof projectUtils.projectSelectInput
  >(query, projectUtils.projectSelectInput)
  const result = {
    ...response,
    data: response.data.map(projectUtils.projectResponseMap),
  }

  if (!query.offset && !query.take) {
    return res.status(StatusCodes.OK).json(result)
  }

  return res.status(StatusCodes.OK).json(result)
}

const getAllProjectsAdmin = async (req: Request, res: Response) => {
  const query = req.query as z.infer<
    typeof projectValidator.getPaginatedProjectsValidator
  >["query"]

  const projects = await projectService.getAllProjects<
    typeof projectUtils.adminProjectSelectInput
  >(query, projectUtils.adminProjectSelectInput)
  const openPositionsCount = await projectService.getAllProjectsAdminCountPart()

  const result = projectUtils.projectAdminCombine(
    projects.data,
    openPositionsCount
  )

  res.status(StatusCodes.OK).json({ data: result, count: projects.count })
}

const getAllProjectNotes = async (_: Request, res: Response) => {
  const projectNotes = await projectService.getAllProjectNotes()
  res.status(StatusCodes.OK).json(projectNotes)
}

const getProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const project = await projectService.getProjectById({ id: projectId })

  res.status(StatusCodes.OK).json(projectUtils.projectResponseMap(project))
}

const getProjectNotesById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  const projectNotes = await projectService.getProjectNotesByProjectId({
    projectId,
  })

  res.status(StatusCodes.OK).json(projectNotes)
}

const getProjectsByUserId = async (req: Request, res: Response) => {
  const { userId } = req.params as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["params"]
  const { status } = req.query as z.infer<
    typeof projectValidator.getProjectByUserIdValidator
  >["query"]
  const projects = await projectService.getProjectByUserId({ userId }, status)
  const mappedProjects = projects.map(userProjectsUtils.userProjectResponseMap)

  res.status(StatusCodes.OK).json(mappedProjects)
}

const getProjectNotesCurrentWeek = async (_: Request, res: Response) => {
  const projectNotes = await projectService.getProjectNotesCurrentWeek()
  res.status(StatusCodes.OK).json(projectNotes)
}

// Function to get all positions on a project
const getAllOpenPositionsOnProject = async (req: Request, res: Response) => {
  const { id } = req.params as z.infer<
    typeof projectValidator.getAllOpenPositionsOnProjectValidator
  >["params"]

  const positions = await projectService.getAllOpenPositionsOnProject({ id })

  const mappedPositions = await Promise.all(
    positions.map(async (position) => ({
      role: position.roleId,
      count:
        position.count -
        (await projectService.getCountOfFilledPositions(
          { projectId: id },
          { roleId: position.roleId }
        )),
    }))
  )
  res.status(StatusCodes.OK).json(mappedPositions)
}

//get open position count
const getCountOfOpenPositions = async (_req: Request, res: Response) => {
  const positions = await projectService.getCountOfOpenPositions()
  const totalPositionCount = positions.totalPositions
  //for loop turns the object containing the numbers into a single int
  let countOfTotalPositions = 0
  for (const count of totalPositionCount) {
    countOfTotalPositions = countOfTotalPositions + count.count
  }

  res
    .status(StatusCodes.OK)
    .json({ count: countOfTotalPositions - positions.countOfFilledPositions })
}

const createProject = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.createProjectValidator
  >["body"]

  const {
    skills,
    languages,
    openPositionsOnProject,
    projectMembers,
    ...projectCreateData
  } = body

  let status: $Enums.ProjectStatus = "UPCOMING"

  if (new Date(projectCreateData.startDate) < new Date()) {
    status = "ONGOING"
  }

  await projectService.createProject({
    ...projectCreateData,
    status: status,
    projectPhases: {
      create: {
        startDate: new Date(),
        ...(projectMembers && projectMembers.length
          ? {
              projectMembers: {
                createMany: {
                  data: projectMembers.map((member) => ({
                    ...member,
                    joinedAt: new Date(),
                  })),
                },
              },
            }
          : {}),
      },
    },
    languages: {
      createMany: {
        data: languages.map((langCode) => ({
          lang: langCode,
        })),
      },
    },
    skillsInProject: {
      create: skills.map((skillId) => ({ skillId })),
    },
    openPositionsOnProject: {
      create: openPositionsOnProject.map((pos) => ({
        roleId: pos.roleId,
        count: pos.count,
        skillsOnOpenPositions: {
          create: pos.skills.map((skillId) => ({ skillId })),
        },
      })),
    },
  })

  res.sendStatus(StatusCodes.CREATED)
}

const createProjectNoteById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.addNoteOnProjectValidator
  >["params"]

  const body = req.body as z.infer<
    typeof projectValidator.addNoteOnProjectValidator
  >["body"]

  await projectService.createProjectNotes({ projectId, note: body.note })

  res.sendStatus(StatusCodes.CREATED)
}

const updateProjectNotesByNoteId = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectNotesValidator
  >["body"]

  const { noteId } = req.params as z.infer<
    typeof projectValidator.updateProjectNotesValidator
  >["params"]

  await projectService.updateProjectNotes({ noteId }, body)

  res.sendStatus(StatusCodes.NO_CONTENT)
}

// Function to create a new position on a project
const createPositionOnProject = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.createPositionOnProjectValidator
  >["params"]
  const { roleId, skills, count } = req.body as z.infer<
    typeof projectValidator.createPositionOnProjectValidator
  >["body"]

  const skillsOnOpenPositions = skills.map((skillId) => ({ skillId: skillId }))

  await projectService.createPositionOnProject({
    projectId,
    roleId,
    count,
    skillsOnOpenPositions: { createMany: { data: skillsOnOpenPositions } },
  })
  res.sendStatus(StatusCodes.CREATED)
}

const addStudentToProject = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["params"]

  const { userId, roleId } = req.body as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["body"]

  const projectPhaseId = await projectService.getLatestProjectPhase({
    id: projectId,
  })

  await projectService.addStudentToProject([{ projectPhaseId, userId, roleId }])

  res.sendStatus(StatusCodes.CREATED)
}

const startNewPhaseById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.projectIdValidator
  >["params"]

  await projectService.startNewPhase({ id: projectId })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

const endProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.projectIdValidator
  >["params"]

  await projectService.endProject({ id: projectId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const updateProjectById = async (req: Request, res: Response) => {
  const body = req.body as z.infer<
    typeof projectValidator.updateProjectValidator
  >["body"]

  const { projectId } = req.params as z.infer<
    typeof projectValidator.updateProjectValidator
  >["params"]

  const { openPositionsOnProject, skills, projectMembers, ...data } = body

  let status: $Enums.ProjectStatus = "UPCOMING"
  if (data.startDate) {
    if (new Date(data.startDate) < new Date()) {
      status = "ONGOING"
    }
  }

  await projectService.deleteOpenPositions({ id: projectId })

  await projectService.updateProject(
    { id: projectId },
    {
      ...data,
      status: status,
      skillsInProject: {
        createMany: {
          data: skills!.map((skill) => ({ skillId: skill })) || [],
          skipDuplicates: true,
        },
      },
      openPositionsOnProject: {
        upsert:
          openPositionsOnProject?.map((position) => ({
            where: {
              projectId_roleId: {
                projectId: projectId,
                roleId: position.roleId,
              },
            },
            create: {
              roleId: position.roleId,
              count: position.count,
              skillsOnOpenPositions: {
                create: position.skills.map((skill) => ({ skillId: skill })),
              },
            },
            update: {
              roleId: position.roleId,
              count: position.count,
              skillsOnOpenPositions: {
                create: position.skills.map((skill) => ({ skillId: skill })),
              },
            },
          })) || [],
      },
    }
  )
  const currentProjectPhase = await projectService.getLatestProjectPhase({
    id: projectId,
  })
  if (projectMembers) {
    const projectMembersMapped = projectMembers.map((member) => ({
      userId: member.userId,
      roleId: member.roleId,
      projectPhaseId: currentProjectPhase,
    }))

    projectService.addStudentToProject(projectMembersMapped)
  }

  res.sendStatus(StatusCodes.NO_CONTENT)
}

// Function to update a position on a project
const updatePositionOnProject = async (req: Request, res: Response) => {
  const { positionId } = req.params as z.infer<
    typeof projectValidator.updatePositionOnProjectValidator
  >["params"]

  const { count } = req.body as z.infer<
    typeof projectValidator.updatePositionOnProjectValidator
  >["body"]

  await projectService.updatePositionOnProject({ id: positionId }, { count })

  res.sendStatus(StatusCodes.OK)
}

const removeStudentFromProjectByPhaseId = async (
  req: Request,
  res: Response
) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["params"]

  const { userId } = req.body as z.infer<
    typeof projectValidator.addStudentToProjectValidator
  >["body"]

  const projectPhaseId = await projectService.getLatestProjectPhase({
    id: projectId,
  })

  await projectService.removeStudentFromProject({ projectPhaseId, userId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

const assignProjectApplicationDeadline = async (
  req: Request,
  res: Response
) => {
  const { applicationDeadline } = req.body as z.infer<
    typeof projectValidator.assignProjectApplicationDeadlineValidator
  >["body"]

  await projectService.assignProjectApplicationDeadline({ applicationDeadline })

  res.sendStatus(StatusCodes.OK)
}

const deleteProjectById = async (req: Request, res: Response) => {
  const { projectId } = req.params as z.infer<
    typeof projectValidator.getProjectByIdValidator
  >["params"]

  await projectService.deleteProject({ id: projectId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

// Function to delete a position on a project
const deletePositionOnProject = async (req: Request, res: Response) => {
  const { positionId } = req.params as z.infer<
    typeof projectValidator.deletePositionOnProjectValidator
  >["params"]

  await projectService.deletePositionOnProject({ id: positionId })
  res.sendStatus(StatusCodes.NO_CONTENT)
}

const deleteProjectNoteByNoteId = async (req: Request, res: Response) => {
  const { noteId } = req.params as z.infer<
    typeof projectValidator.deleteProjectNotesValidator
  >["params"]

  await projectService.deleteProjectNote({ noteId: noteId })

  res.sendStatus(StatusCodes.NO_CONTENT)
}

export const projectController = {
  getAllProjects,
  getAllProjectsAdmin,
  getAllProjectNotes,
  getProjectById,
  getProjectNotesById,
  getProjectsByUserId,
  getProjectNotesCurrentWeek,
  getAllOpenPositionsOnProject,
  getCountOfOpenPositions,
  createProject,
  createProjectNoteById,
  createPositionOnProject,
  updateProjectNotesByNoteId,
  addStudentToProject,
  startNewPhaseById,
  endProjectById,
  updateProjectById,
  updatePositionOnProject,
  assignProjectApplicationDeadline,
  removeStudentFromProjectByPhaseId,
  deleteProjectById,
  deletePositionOnProject,
  deleteProjectNoteByNoteId,
}

export interface Application {
    openPositionId: string
    body: string
    role: string
    priority: number
}

export interface ExtendedApplication extends Application {
    courseName: string
    appliedAt: Date
}
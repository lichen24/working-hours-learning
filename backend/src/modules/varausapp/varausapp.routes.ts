import express from 'express'
import { bookingRouter } from './booking/booking.routes'
import { reservableRouter } from './reservable/reservable.routes'

export const varausAppRouter = express.Router()
varausAppRouter.use('/booking', bookingRouter)
varausAppRouter.use('/reservable', reservableRouter)

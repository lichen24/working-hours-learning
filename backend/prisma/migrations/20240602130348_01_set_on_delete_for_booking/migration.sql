-- DropForeignKey
ALTER TABLE `booking` DROP FOREIGN KEY `booking_reservableId_fkey`;

-- DropForeignKey
ALTER TABLE `booking` DROP FOREIGN KEY `booking_userId_fkey`;

-- AddForeignKey
ALTER TABLE `booking` ADD CONSTRAINT `booking_userId_fkey` FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `booking` ADD CONSTRAINT `booking_reservableId_fkey` FOREIGN KEY (`reservableId`) REFERENCES `reservable`(`id`) ON DELETE CASCADE ON UPDATE CASCADE;

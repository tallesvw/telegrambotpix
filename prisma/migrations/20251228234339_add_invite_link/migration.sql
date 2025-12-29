/*
  Warnings:

  - Added the required column `usedInvite` to the `Payment` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `payment` ADD COLUMN `inviteLink` VARCHAR(191) NULL,
    ADD COLUMN `usedInvite` BOOLEAN NOT NULL;

/*
  Warnings:

  - You are about to drop the `peer_assessments` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `self_assessments` table. If the table is not empty, all the data it contains will be lost.

*/
-- CreateEnum
CREATE TYPE "DocumentStatus" AS ENUM ('APPROVED', 'ARCHIVED', 'DECLINED', 'EDITABLE', 'PENDING', 'RESUBMIT');

-- DropForeignKey
ALTER TABLE "peer_assessments" DROP CONSTRAINT "peer_assessments_assessedId_fkey";

-- DropForeignKey
ALTER TABLE "peer_assessments" DROP CONSTRAINT "peer_assessments_assessorId_fkey";

-- DropForeignKey
ALTER TABLE "peer_assessments" DROP CONSTRAINT "peer_assessments_courseId_fkey";

-- DropForeignKey
ALTER TABLE "peer_assessments" DROP CONSTRAINT "peer_assessments_projectId_fkey";

-- DropForeignKey
ALTER TABLE "self_assessments" DROP CONSTRAINT "self_assessments_courseId_fkey";

-- DropForeignKey
ALTER TABLE "self_assessments" DROP CONSTRAINT "self_assessments_projectId_fkey";

-- DropForeignKey
ALTER TABLE "self_assessments" DROP CONSTRAINT "self_assessments_userId_fkey";

-- DropTable
DROP TABLE "peer_assessments";

-- DropTable
DROP TABLE "self_assessments";

-- CreateTable
CREATE TABLE "documents" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "semester" TEXT NOT NULL,
    "type" TEXT NOT NULL,

    CONSTRAINT "documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "filled_documents" (
    "id" TEXT NOT NULL,
    "fillDate" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "documentId" TEXT NOT NULL,
    "projectMemberId" TEXT NOT NULL,
    "projectId" TEXT,
    "assesseeId" TEXT,
    "statusRel" "DocumentStatus" NOT NULL,

    CONSTRAINT "filled_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "document_answers" (
    "answerText" TEXT,
    "itemId" TEXT NOT NULL,
    "filledDocumentId" TEXT NOT NULL,
    "selectedOptionId" TEXT,

    CONSTRAINT "document_answers_pkey" PRIMARY KEY ("itemId","filledDocumentId")
);

-- CreateTable
CREATE TABLE "document_items" (
    "id" TEXT NOT NULL,
    "itemNumber" INTEGER NOT NULL,
    "isMandatory" BOOLEAN NOT NULL,
    "sectionId" TEXT NOT NULL,

    CONSTRAINT "document_items_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "document_type" (
    "type" TEXT NOT NULL,

    CONSTRAINT "document_type_pkey" PRIMARY KEY ("type")
);

-- CreateTable
CREATE TABLE "document_sections" (
    "id" TEXT NOT NULL,
    "sectionNumber" INTEGER NOT NULL,
    "documentId" TEXT NOT NULL,

    CONSTRAINT "document_sections_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "multiple_choice" (
    "id" TEXT NOT NULL,
    "hasTextBox" BOOLEAN NOT NULL,
    "itemId" TEXT NOT NULL,

    CONSTRAINT "multiple_choice_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "multiple_choice_option" (
    "id" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    "questionId" TEXT NOT NULL,

    CONSTRAINT "multiple_choice_option_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "free_word_field" (
    "id" TEXT NOT NULL,
    "characterLimit" INTEGER NOT NULL,
    "itemId" TEXT NOT NULL,

    CONSTRAINT "free_word_field_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "item_translations" (
    "description" TEXT NOT NULL,
    "itemId" TEXT NOT NULL,
    "languageCode" TEXT NOT NULL,

    CONSTRAINT "item_translations_pkey" PRIMARY KEY ("itemId","languageCode")
);

-- CreateTable
CREATE TABLE "option_translation" (
    "description" TEXT NOT NULL,
    "optionId" TEXT NOT NULL,
    "languageCode" TEXT NOT NULL,

    CONSTRAINT "option_translation_pkey" PRIMARY KEY ("optionId","languageCode")
);

-- CreateTable
CREATE TABLE "section_translations" (
    "header" TEXT NOT NULL,
    "sectionId" TEXT NOT NULL,
    "languageCode" TEXT NOT NULL,

    CONSTRAINT "section_translations_pkey" PRIMARY KEY ("sectionId","languageCode")
);

-- CreateIndex
CREATE UNIQUE INDEX "multiple_choice_itemId_key" ON "multiple_choice"("itemId");

-- CreateIndex
CREATE UNIQUE INDEX "free_word_field_itemId_key" ON "free_word_field"("itemId");

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_type_fkey" FOREIGN KEY ("type") REFERENCES "document_type"("type") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "documents" ADD CONSTRAINT "documents_semester_fkey" FOREIGN KEY ("semester") REFERENCES "project_phases"("phase") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "filled_documents" ADD CONSTRAINT "filled_documents_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "filled_documents" ADD CONSTRAINT "filled_documents_projectId_fkey" FOREIGN KEY ("projectId") REFERENCES "projects"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "filled_documents" ADD CONSTRAINT "filled_documents_projectMemberId_fkey" FOREIGN KEY ("projectMemberId") REFERENCES "users_positions"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "filled_documents" ADD CONSTRAINT "filled_documents_assesseeId_fkey" FOREIGN KEY ("assesseeId") REFERENCES "users_positions"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_answers" ADD CONSTRAINT "document_answers_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "document_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_answers" ADD CONSTRAINT "document_answers_filledDocumentId_fkey" FOREIGN KEY ("filledDocumentId") REFERENCES "filled_documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_answers" ADD CONSTRAINT "document_answers_selectedOptionId_fkey" FOREIGN KEY ("selectedOptionId") REFERENCES "multiple_choice_option"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_items" ADD CONSTRAINT "document_items_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "document_sections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "document_sections" ADD CONSTRAINT "document_sections_documentId_fkey" FOREIGN KEY ("documentId") REFERENCES "documents"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "multiple_choice" ADD CONSTRAINT "multiple_choice_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "document_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "multiple_choice_option" ADD CONSTRAINT "multiple_choice_option_questionId_fkey" FOREIGN KEY ("questionId") REFERENCES "multiple_choice"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "free_word_field" ADD CONSTRAINT "free_word_field_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "document_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "item_translations" ADD CONSTRAINT "item_translations_itemId_fkey" FOREIGN KEY ("itemId") REFERENCES "document_items"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "item_translations" ADD CONSTRAINT "item_translations_languageCode_fkey" FOREIGN KEY ("languageCode") REFERENCES "languages"("lang") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "option_translation" ADD CONSTRAINT "option_translation_optionId_fkey" FOREIGN KEY ("optionId") REFERENCES "multiple_choice_option"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "option_translation" ADD CONSTRAINT "option_translation_languageCode_fkey" FOREIGN KEY ("languageCode") REFERENCES "languages"("lang") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "section_translations" ADD CONSTRAINT "section_translations_sectionId_fkey" FOREIGN KEY ("sectionId") REFERENCES "document_sections"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "section_translations" ADD CONSTRAINT "section_translations_languageCode_fkey" FOREIGN KEY ("languageCode") REFERENCES "languages"("lang") ON DELETE RESTRICT ON UPDATE CASCADE;

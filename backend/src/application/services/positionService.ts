import { PrismaClient } from '@prisma/client';
import { Application } from '../../domain/models/Application';

const prisma = new PrismaClient();

export const getCandidatesByPosition = async (positionId: number) => {
    const applications = await prisma.application.findMany({
        where: { positionId },
        include: {
            candidate: true,
            interviewStep: true,
            interviews: true,
        },
    });

    return applications.map((app) => {
        const scores = app.interviews
            .map((i) => i.score)
            .filter((s): s is number => s !== null);

        const averageScore =
            scores.length > 0
                ? scores.reduce((sum, s) => sum + s, 0) / scores.length
                : null;

        return {
            candidateId: app.candidateId,
            fullName: `${app.candidate.firstName} ${app.candidate.lastName}`,
            currentInterviewStep: {
                id: app.interviewStep.id,
                name: app.interviewStep.name,
            },
            averageScore,
        };
    });
};

export const updateApplicationStage = async (
    applicationId: number,
    interviewStepId: number
) => {
    const application = await Application.findOne(applicationId);
    if (!application) {
        throw new Error('Application not found');
    }

    const step = await prisma.interviewStep.findUnique({
        where: { id: interviewStepId },
    });
    if (!step) {
        throw new Error('Interview step not found');
    }

    application.currentInterviewStep = interviewStepId;
    return await application.save();
};

import { Request, Response } from 'express';
import { getCandidatesByPosition, updateApplicationStage } from '../../application/services/positionService';

export const getCandidatesByPositionController = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid position ID' });
    }

    try {
        const candidates = await getCandidatesByPosition(id);
        return res.status(200).json(candidates);
    } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

export const updateCandidateStageController = async (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({ error: 'Invalid application ID' });
    }

    const { currentInterviewStep } = req.body;
    if (typeof currentInterviewStep !== 'number') {
        return res.status(400).json({ error: 'currentInterviewStep must be a number' });
    }

    try {
        const updated = await updateApplicationStage(id, currentInterviewStep);
        return res.status(200).json({ message: 'Stage updated successfully', data: updated });
    } catch (error) {
        if (error instanceof Error) {
            if (
                error.message === 'Application not found' ||
                error.message === 'Interview step not found'
            ) {
                return res.status(404).json({ error: error.message });
            }
        }
        return res.status(500).json({ error: 'Internal Server Error' });
    }
};

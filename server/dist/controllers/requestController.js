import * as requestService from '../services/requestService.js';
export async function getStats(req, res) {
    const stats = await requestService.getStats(req.user);
    res.json(stats);
}
export async function getRequests(req, res) {
    const status = typeof req.query.status === 'string' ? req.query.status : undefined;
    const requests = await requestService.getRequests(req.user, status);
    res.json({ requests });
}
export async function createRequest(req, res) {
    const request = await requestService.createRequest(req.body, req.user.id);
    res.status(201).json({ request });
}
export async function assignRequest(req, res) {
    const { assignedTo } = req.body;
    const request = await requestService.assignRequest(req.params.id, assignedTo);
    res.json({ request });
}
export async function updateStatus(req, res) {
    const { status } = req.body;
    const request = await requestService.updateRequestStatus(req.params.id, status, req.user);
    res.json({ request });
}
//# sourceMappingURL=requestController.js.map
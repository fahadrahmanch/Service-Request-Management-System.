import * as authService from '../services/authService.js';
export async function login(req, res) {
    const result = await authService.login(req.body);
    res.json(result);
}
export async function getEmployees(_req, res) {
    const employees = await authService.getEmployees();
    res.json({ employees });
}
//# sourceMappingURL=authController.js.map
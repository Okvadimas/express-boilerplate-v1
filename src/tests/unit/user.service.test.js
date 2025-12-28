const userService = require('../../services/user.service');
const userRepo = require('../../repositories/user.repository');

jest.mock('../../repositories/user.repository');

describe('userService', () => {
  test('getAllUsers returns list', async () => {
    userRepo.findAll.mockResolvedValue([{ id: '1', email: 'a@a.com' }]);
    const users = await userService.getAllUsers();
    expect(users).toHaveLength(1);
  });
});

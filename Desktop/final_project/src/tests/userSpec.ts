import { UserModel } from '../models/user';

const userModel = new UserModel();

describe('User Model Test', () => {
  it('should create a user', async () => {
    const user = await userModel.create({
      first_name: 'test',
      last_name: 'user',
      password: '12345'
    });

    expect(user.first_name).toBe('test');
  });

  it('should return list of users', async () => {
    const users = await userModel.index();
    expect(users.length).toBeGreaterThan(0);
  });
});

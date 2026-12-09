// Public demo credentials, shown on the Sauce Demo login page itself.
export const PASSWORD = 'secret_sauce';

export type User = { username: string; password: string };

export const users = {
  standard: { username: 'standard_user', password: PASSWORD } as User,
  lockedOut: { username: 'locked_out_user', password: PASSWORD } as User,
};

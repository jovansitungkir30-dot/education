/** A one-time message about an e-mail link, passed from start-up to the sign-in page. */
let message: string | null = null;

export const emailNotice = {
  set: (text: string | null) => {
    message = text;
  },
  take: () => message,
};

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

export type User = {
  id: string;
  name: string;
  contact: string;
  email?: string;
  address?: string;
};
type StoredUser = User & { passwordHash: string };
type Result = { ok: true } | { ok: false; error: string };

type AuthState = {
  users: StoredUser[];
  user: User | null;
  signUp: (input: {
    name: string;
    contact: string;
    password: string;
  }) => Promise<Result>;
  logIn: (contact: string, password: string) => Promise<Result>;
  logOut: () => void;
  updateProfile: (input: {
    firstName: string;
    lastName: string;
    email: string;
    address: string;
    currentPassword: string;
    newPassword: string;
  }) => Promise<Result>;
};

async function hashPassword(password: string) {
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

const normalize = (contact: string) =>
  contact.trim().toLowerCase().replace(/[\s-]/g, "");

export const useAuth = create<AuthState>()(
  persist(
    (set, get) => ({
      users: [],
      user: null,

      signUp: async ({ name, contact, password }) => {
        // আগে সেভ করা অ্যাকাউন্টগুলো লোড (নইলে পুরনো তালিকা মুছে যেতে পারে)
        await useAuth.persist.rehydrate();

        const key = normalize(contact);
        if (get().users.some((u) => u.contact === key)) {
          return {
            ok: false,
            error: "An account with this email or phone number already exists.",
          };
        }
        const passwordHash = await hashPassword(password);
        const user: User = {
          id: crypto.randomUUID(),
          name: name.trim(),
          contact: key,
        };
        set((state) => ({
          users: [...state.users, { ...user, passwordHash }],
          user,
        }));
        return { ok: true };
      },

      logIn: async (contact, password) => {
        await useAuth.persist.rehydrate();

        const key = normalize(contact);
        const found = get().users.find((u) => u.contact === key);
        if (!found) {
          return {
            ok: false,
            error:
              "No account found with this email or phone number. Please sign up first.",
          };
        }
        const passwordHash = await hashPassword(password);
        if (found.passwordHash !== passwordHash) {
          return { ok: false, error: "Incorrect password. Please try again." };
        }
        const { passwordHash: _hash, ...user } = found;
        void _hash;
        set({ user });
        return { ok: true };
      },

      logOut: () => set({ user: null }),

      updateProfile: async ({
        firstName,
        lastName,
        email,
        address,
        currentPassword,
        newPassword,
      }) => {
        const state = get();
        const current = state.user;
        if (!current) return { ok: false, error: "Please log in first." };
        const stored = state.users.find((u) => u.id === current.id);
        if (!stored) return { ok: false, error: "Account not found." };

        let passwordHash = stored.passwordHash;
        if (newPassword) {
          if ((await hashPassword(currentPassword)) !== stored.passwordHash) {
            return { ok: false, error: "Current password is incorrect." };
          }
          passwordHash = await hashPassword(newPassword);
        }

        const user: User = {
          id: current.id,
          name: `${firstName} ${lastName}`.trim(),
          contact: current.contact,
          email: email.trim(),
          address: address.trim(),
        };
        set((s) => ({
          user,
          users: s.users.map((u) =>
            u.id === current.id ? { ...user, passwordHash } : u,
          ),
        }));
        return { ok: true };
      },
    }),
    {
      name: "exclusive-auth",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    },
  ),
);
export type User = {
  id: number;
  name: string;
  email: string;
};


const DELAY = Math.floor(Math.random() * (1500 - 200 + 1)) + 200;

const initialUsers: User[] = [
  { id: 1, name: "Alex Morgan", email: "alex@mail.com" },
  { id: 2, name: "Alice Brown", email: "alice@mail.com" },
  { id: 3, name: "John Smith", email: "john@mail.com" },
  { id: 4, name: "Emma Wilson", email: "emma@mail.com" },
  { id: 5, name: "David Clark", email: "david@mail.com" },
  { id: 6, name: "Alan White", email: "alan@mail.com" },
  { id: 7, name: "James Taylor", email: "james@mail.com" },
  { id: 8, name: "Olivia Martin", email: "olivia@mail.com" },
  { id: 9, name: "Alexander Lee", email: "lee@mail.com" },
  { id: 10, name: "Daniel Miller", email: "daniel@mail.com" },
];

const firstNames = [
  "Sophia", "Michael", "Isabella", "William", "Charlotte",
  "Benjamin", "Amelia", "Lucas", "Mia", "Henry",
];

const lastNames = [
  "Anderson", "Thomas", "Jackson", "Harris", "Moore",
  "Lewis", "Walker", "Hall", "Young", "King",
];

const generatedUsers: User[] = firstNames.flatMap((first, i) =>
  lastNames.map((last, j) => ({
    id: 11 + i * lastNames.length + j,
    name: `${first} ${last}`,
    email: `${first}.${last}@mail.com`.toLowerCase(),
  })),
);

const users = [...initialUsers, ...generatedUsers];

const projectMemberIds = new Set<number>();

const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export async function searchUsers(query: string): Promise<User[]> {
  const normalized = query.trim().toLowerCase();

  // Deliberately different latency for reproducing race conditions.
  await delay(normalized.length === 1 ? 1800 : 400);

  if (normalized === "error") {
    throw new Error("Failed to search users");
  }

  return users
    .filter((user) =>
      user.name.toLowerCase().includes(normalized) ||
      user.email.toLowerCase().includes(normalized),
    )
    .map((user) => ({ ...user }));
}

export async function getProjectMembers(): Promise<User[]> {
  await delay(DELAY);

  return users
    .filter((user) => projectMemberIds.has(user.id))
    .map((user) => ({ ...user }));
}

export async function addProjectMember(userId: number): Promise<User> {
  await delay(DELAY);

  const user = users.find((user) => user.id === userId);

  if (!user) {
    throw new Error("User not found");
  }

  if (projectMemberIds.has(userId)) {
    throw new Error("User is already a project member");
  }

  projectMemberIds.add(userId);

  return { ...user };
}

export async function removeProjectMember(userId: number): Promise<void> {
  await delay(DELAY);

  if (!projectMemberIds.has(userId)) {
    throw new Error("User is not a project member");
  }

  projectMemberIds.delete(userId);
}

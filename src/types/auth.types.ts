export interface AuthDetailsType {
  email: string;
  password: string;
}

export interface RoleContextType {
  role?: "Encoder" | "Police" | "Agent" | undefined;
  setRole?: React.Dispatch<React.SetStateAction< "Encoder" | "Police" | "Agent" | undefined>>;
}

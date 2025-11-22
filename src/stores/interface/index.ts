export type AssemblySizeType = "large" | "default" | "small";

/* GlobalState */
export interface GlobalState {
  assemblySize: AssemblySizeType;
  primary: string;
  isDark: boolean;
  isCollapse: boolean;
  footer: boolean;
}

/* UserState */
export interface UserState {
  token: string;
  userInfo: { name: string };
}

/* AuthState */
export interface AuthState {
  routeName: string;
  authButtonList: {
    [key: string]: string[];
  };
  authMenuList: Menu.MenuOptions[];
}

/* KeepAliveState */
export interface KeepAliveState {
  keepAliveName: string[];
}

export type EntityListItemType= {
  id: string | number;
  avatar: string;
  title: string;
  heading: string;
  description: string;
};

export interface Post {
  post_id: string;
  title: string;
  description?: string | null;
  media: {
    filename_disk: string | null;
  };
  subtitle?: string | null;
  date_created: string;
  user_created: {
    id: string;
    avatar: {
      filename_disk: string | null;
    };
    first_name: string;
    last_name: string;
  };
}
interface User {
  appearance: null;
  auth_data: null;
  avatar: string;
  description: null;
  email: "disha.talreja@starworks.world";
  email_notifications: true;
  external_identifier: null;
  first_name: "Disha";
  id: "ebfa57ae-7245-4c29-a302-42d69da5f5da";
  language: null;
  last_access: "2024-09-09T07:41:13.978Z";
  last_name: "Talreja";
  last_page: "/users";
  location: null;
  password: "**********";
  policies: [];
  provider: "default";
  role: "e8fb069f-22ef-4318-aa61-173a15e24df6";
  status: "active";
  tags: null;
  tfa_secret: null;
  theme_dark: null;
  theme_dark_overrides: null;
  theme_light: null;
  theme_light_overrides: null;
  title: null;
  token: null;
}
